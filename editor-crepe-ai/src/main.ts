import { Crepe, CrepeFeature } from '@milkdown/crepe'
import '@milkdown/crepe/theme/common/style.css'
import '@milkdown/crepe/theme/frame.css'

import { demoProvider } from './demo-provider'

const markdown = `# Milkdown Editor Crepe AI

Select this paragraph. Then click the AI button in the toolbar and write an instruction.

The output does not change the document. It shows as a review, and you accept or reject the changes.

> This example uses a demo provider that sends a fixed text. It needs no API key.
`

const crepe = new Crepe({
  root: '#app',
  defaultValue: markdown,
  features: {
    [CrepeFeature.AI]: true,
  },
  featureConfigs: {
    [CrepeFeature.AI]: {
      // See README.md to use a real model.
      provider: demoProvider,
      onError: (error) => console.error(error),
    },
  },
})

await crepe.create()
