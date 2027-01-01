import { Crepe, CrepeFeature } from '@milkdown/crepe'
import '@milkdown/crepe/theme/common/style.css'
import '@milkdown/crepe/theme/frame.css'
import './style.css'

import { components } from './components'

const markdown = `# Milkdown Editor Crepe MDX

<Callout type="warning">
  The content of a callout is **markdown**, and you can edit it.
</Callout>

Click a component to edit its props. Type \`/\` in an empty line to insert a component.

<Rating label="Milkdown" value={4} />

Press <Kbd>Ctrl</Kbd> and <Kbd>Z</Kbd> to undo.
`

await new Crepe({
  root: '#app',
  defaultValue: markdown,
  features: {
    [CrepeFeature.Mdx]: true,
  },
  featureConfigs: {
    [CrepeFeature.Mdx]: { components },
  },
}).create()
