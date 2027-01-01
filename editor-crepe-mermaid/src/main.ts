import { Crepe, CrepeFeature } from '@milkdown/crepe'
import '@milkdown/crepe/theme/common/style.css'
import '@milkdown/crepe/theme/frame.css'

const markdown = `# Milkdown Editor Crepe Mermaid

Edit the code, and the diagram changes.

\`\`\`mermaid
flowchart LR
  Markdown --> Parser --> Editor
  Editor --> Serializer --> Markdown
\`\`\`

\`\`\`mermaid
sequenceDiagram
  User->>Editor: Type text
  Editor->>Listener: Send markdown
  Listener-->>User: Show saved state
\`\`\`
`

await new Crepe({
  root: '#app',
  defaultValue: markdown,
  features: {
    [CrepeFeature.Mermaid]: true,
  },
}).create()
