import type { AIProvider } from '@milkdown/crepe/feature/ai'

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

// A provider is an async generator that yields pieces of markdown.
// This one sends a fixed text, so the example runs without an API key.
export const demoProvider: AIProvider = async function* (context, signal) {
  const output = `This text comes from the **demo provider**. Your instruction was: *${context.instruction}*`

  for (const token of output.split(/(?<= )/)) {
    await wait(60)
    // The signal aborts when the user stops the session.
    if (signal.aborted) return
    yield token
  }
}
