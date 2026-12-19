/**
 * Desktop attention notice over the Host's Node IPC channel. The wire message carries only a
 * category, never tool arguments or user data.
 */

/** Attention categories the Desktop main process recognizes. */
export type DesktopAttentionKind = 'approval' | 'ask-user' | 'reminder' | 'message'
  | 'job-done' | 'goal-done' | 'team-done' | 'report' | 'session-done'

/**
 * Notify the Desktop main process that the user's attention is needed. Runs only inside an IPC
 * child; CLI and test processes have no channel and continue unchanged.
 * @param kind - The category the Desktop main process should surface.
 */
export function sendDesktopAttention(kind: DesktopAttentionKind): void {
  if (!process.connected || process.send === undefined) return
  try {
    process.send({ type: 'attention', kind }, (_sendError) => {
      // The notice is advisory: a failed write must not fail the operation that triggered it.
    })
  } catch (_ipcError) {
    // The channel can close between the guard and the write; no other failure mode matters here.
  }
}
