import { diffComponent } from '@milkdown/kit/component/diff'
import { defaultValueCtx, Editor, rootCtx } from '@milkdown/kit/core'
import {
  acceptAllDiffsCmd,
  clearDiffReviewCmd,
  diff,
  startDiffReviewCmd,
} from '@milkdown/kit/plugin/diff'
import { commonmark } from '@milkdown/kit/preset/commonmark'
import { callCommand } from '@milkdown/kit/utils'
import { nord } from '@milkdown/theme-nord'

import '@milkdown/theme-nord/style.css'
import './style.css'

const markdown = `# Milkdown Vanilla Diff

This is the first version of the document.

- Write text
- Read text
`

const nextMarkdown = `# Milkdown Vanilla Diff

This is the **second** version of the document.

- Write text
- Review text
- Read text

This paragraph is new.
`

const editor = await Editor.make()
  .config((ctx) => {
    ctx.set(rootCtx, '#app')
    ctx.set(defaultValueCtx, markdown)
  })
  .config(nord)
  .use(commonmark)
  .use(diff)
  .use(diffComponent)
  .create()

const onClick = (id: string, run: () => void) =>
  document.getElementById(id)?.addEventListener('click', run)

// The editor does not accept local edits until the review ends.
onClick('start', () =>
  editor.action(callCommand(startDiffReviewCmd.key, nextMarkdown))
)
onClick('accept-all', () => editor.action(callCommand(acceptAllDiffsCmd.key)))
// This removes the changes that are left. It keeps the accepted changes.
onClick('clear', () => editor.action(callCommand(clearDiffReviewCmd.key)))
