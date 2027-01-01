import { Crepe } from '@milkdown/crepe'
import { collab } from '@milkdown/crepe/feature/collab'
import { collabServiceCtx } from '@milkdown/kit/plugin/collab'
import { Awareness } from 'y-protocols/awareness'
import { Doc } from 'yjs'

import '@milkdown/crepe/theme/common/style.css'
import '@milkdown/crepe/theme/frame.css'
import '@milkdown/crepe/theme/common/collab.css'
import './style.css'

import { connectPeers } from './connect-peers'

const markdown = `# Milkdown Editor Crepe Collab

Type in one editor. The other editor shows the change and the cursor.

Undo only reverts the changes of its own editor.
`

const createPeer = async (root: string, name: string, color: string) => {
  const doc = new Doc()
  const awareness = new Awareness(doc)
  const crepe = new Crepe({ root })

  // Add the collab feature before `create`.
  crepe.addFeature(collab, {
    fragment: doc.getXmlFragment('prosemirror'),
    awareness,
    user: { name, color },
  })
  await crepe.create()

  return { crepe, doc, awareness }
}

const alice = await createPeer('#alice', 'Alice', '#5e81ac')
const bob = await createPeer('#bob', 'Bob', '#a3be8c')

// In an app, use a provider such as `y-websocket` in place of this function.
connectPeers(alice, bob)

// The shared document replaces `defaultValue`, so write the first content to it.
// Only one peer does this.
alice.crepe.editor.action((ctx) => {
  ctx.get(collabServiceCtx).applyTemplate(markdown)
})
