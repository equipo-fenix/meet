/**
 * ¿La sesión ya terminó en APEX? «Finalizar» termina para todos y para siempre (como Zoom), pero un pase ya firmado
 * dura 6-12 h: sin esta pregunta, recargar la sala con el mismo enlace la volvía a abrir. Si APEX no contesta, se deja
 * pasar (fail-open): una caída de APEX no debe tumbar una clase en curso.
 */
const APEX_FUNCTIONS_URL =
  process.env.NEXT_PUBLIC_APEX_FUNCTIONS_URL ??
  'https://cmblgqzezfzmqkhkunto.supabase.co/functions/v1';

export async function laSesionTermino(
  sessionId: string | undefined,
  fetchImpl: typeof fetch = fetch,
): Promise<boolean> {
  if (!sessionId) return false;
  try {
    const res = await fetchImpl(`${APEX_FUNCTIONS_URL}/webinar-room-pass`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ session_id: sessionId, solo_estado: true }),
      signal: AbortSignal.timeout(2500),
    });
    if (res.status !== 403) return false;
    const body = (await res.json().catch(() => null)) as { reason?: string } | null;
    return body?.reason === 'session_ended';
  } catch {
    return false;
  }
}
