import { describe, expect, it } from 'vitest';
import { laSesionTermino } from './sesionTerminada';

const resp = (status: number, body: unknown) =>
  (async () => new Response(JSON.stringify(body), { status })) as unknown as typeof fetch;

describe('laSesionTermino', () => {
  it('terminó solo si APEX dice 403 session_ended', async () => {
    expect(await laSesionTermino('s1', resp(403, { ok: false, reason: 'session_ended' }))).toBe(
      true,
    );
    expect(await laSesionTermino('s1', resp(403, { ok: false, reason: 'missing_key' }))).toBe(
      false,
    );
    expect(await laSesionTermino('s1', resp(200, { ok: true, ended: false }))).toBe(false);
  });
  it('sin id o si APEX no contesta, deja pasar (fail-open)', async () => {
    expect(await laSesionTermino(undefined, resp(403, { reason: 'session_ended' }))).toBe(false);
    const caido = (async () => {
      throw new Error('red');
    }) as unknown as typeof fetch;
    expect(await laSesionTermino('s1', caido)).toBe(false);
  });
});
