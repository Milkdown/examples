# Milkdown Examples: Editor Crepe AI

An example for using the AI feature of crepe. The output streams into a review, and the user accepts or rejects each change.

[![Open in StackBlitz](https://developer.stackblitz.com/img/open_in_stackblitz.svg)](https://stackblitz.com/github/Milkdown/examples/tree/main/editor-crepe-ai)

## Getting Started

1. Clone the repo.

2. Install dependencies by `pnpm install`.

3. Run the example by `pnpm start`.

## Use a Real Model

Crepe has providers for OpenAI and Anthropic. Replace `demoProvider` in `src/main.ts`:

```ts
import { createOpenAIProvider } from '@milkdown/crepe/llm-providers/openai'

const provider = createOpenAIProvider({
  // Your backend adds the API key and sends the request to OpenAI.
  baseURL: 'https://your-backend.example.com',
  model: 'your-model',
})
```

Do not put an API key in the code of the page. All visitors can read it.
