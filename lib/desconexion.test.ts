import { describe, expect, it } from 'vitest';
import { DisconnectReason } from 'livekit-client';
import { esSalidaNormal, textoDelMotivo } from './desconexion';

describe('desconexion', () => {
  it('salir, sala borrada o expulsión llevan a /salir', () => {
    for (const r of [
      DisconnectReason.CLIENT_INITIATED,
      DisconnectReason.ROOM_DELETED,
      DisconnectReason.PARTICIPANT_REMOVED,
      undefined,
    ])
      expect(esSalidaNormal(r)).toBe(true);
  });
  it('una falla NO es salida normal y dice su motivo', () => {
    for (const r of [
      DisconnectReason.DUPLICATE_IDENTITY,
      DisconnectReason.JOIN_FAILURE,
      DisconnectReason.SIGNAL_CLOSE,
      DisconnectReason.UNKNOWN_REASON,
    ])
      expect(esSalidaNormal(r)).toBe(false);
    expect(textoDelMotivo(DisconnectReason.DUPLICATE_IDENTITY)).toContain('DUPLICATE_IDENTITY');
  });
});
