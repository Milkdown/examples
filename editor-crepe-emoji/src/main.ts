import { Crepe, CrepeFeature } from '@milkdown/crepe'
import { type EmojiSuggestion, searchEmoji } from '@milkdown/kit/plugin/emoji'
import '@milkdown/crepe/theme/common/style.css'
import '@milkdown/crepe/theme/frame.css'

const markdown = `# Milkdown Editor Crepe Emoji :tada:

The editor reads shortcodes such as :rocket: and :heart: from markdown.

Type a colon and two or more characters, for example \`:smi\`, to open the list.

Type \`:milkdown\` to find a custom keyword.
`

// Add your own keywords before the default results.
const customEmoji: EmojiSuggestion[] = [{ emoji: '🍼', name: 'milkdown' }]

await new Crepe({
  root: '#app',
  defaultValue: markdown,
  features: {
    [CrepeFeature.Emoji]: true,
  },
  featureConfigs: {
    [CrepeFeature.Emoji]: {
      search: (keyword) => [
        ...customEmoji.filter(({ name }) => name.startsWith(keyword)),
        ...searchEmoji(keyword),
      ],
    },
  },
}).create()
