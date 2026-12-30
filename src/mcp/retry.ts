/** An error whose message is safe and useful to show to the person asking. */
export class UserFacingError extends Error {}

/**
 * Retry `task` until it works or `totalMs` runs out. A sleeping service can
 * refuse or drop its first connections while it wakes.
 */
export async function retryFor<T>(
  totalMs: number,
  task: () => Promise<T>
): Promise<T> {
  const deadline = Date.now() + totalMs;
  let delay = 500;

  for (;;) {
    try {
      return await task();
    } catch (error) {
      if (error instanceof UserFacingError || Date.now() + delay > deadline) {
        throw error;
      }
      await Bun.sleep(delay);
      delay = Math.min(delay * 2, 5000);
    }
  }
}
