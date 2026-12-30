import { DisconnectReason } from 'livekit-client';

/**
 * Qué hacer cuando la sala se desconecta. Antes, CUALQUIER desconexión (incluso un error) llevaba a /salir, y el
 * anfitrión veía «Sesión finalizada» sin saber por qué. Solo salir, terminar la sala o ser expulsado son una salida normal;
 * lo demás es una falla y se muestra con su motivo.
 */
export function esSalidaNormal(reason?: DisconnectReason): boolean {
  return (
    reason === undefined || // sin motivo: salida normal de siempre
    reason === DisconnectReason.CLIENT_INITIATED ||
    reason === DisconnectReason.ROOM_DELETED ||
    reason === DisconnectReason.PARTICIPANT_REMOVED ||
    reason === DisconnectReason.ROOM_CLOSED
  );
}

export function textoDelMotivo(reason?: DisconnectReason): string {
  const nombre =
    reason === undefined ? 'desconocido' : (DisconnectReason[reason] ?? String(reason));
  return `Se perdió la conexión con la sala (${nombre}).`;
}
