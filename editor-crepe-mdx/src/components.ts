import type {
  MdxComponentSpec,
  MdxPropValue,
} from '@milkdown/crepe/feature/mdx'

// The editor does not run the code of the document.
// The value of an expression prop is its source text.
const textOf = (value: MdxPropValue | undefined, fallback: string) => {
  if (typeof value === 'string') return value
  if (typeof value === 'object') return value.expression
  return fallback
}

// A component with block content. `contentDOM` holds the editable content.
const Callout: MdxComponentSpec = {
  content: 'block',
  label: 'Callout',
  props: {
    type: { type: 'enum', options: ['info', 'warning'], default: 'info' },
  },
  render: ({ props }) => {
    const dom = document.createElement('div')
    dom.className = 'callout'
    dom.dataset.tone = textOf(props.type, 'info')
    return { dom, contentDOM: dom }
  },
}

// A component with no content. The editor draws it again when a prop changes.
const Rating: MdxComponentSpec = {
  content: 'none',
  label: 'Rating',
  props: {
    label: { type: 'string', label: 'Label' },
    value: { type: 'number', label: 'Value' },
  },
  render: ({ props }) => {
    const value = Number(textOf(props.value, '0')) || 0
    const stars = Math.min(5, Math.max(0, Math.round(value)))

    const dom = document.createElement('div')
    dom.className = 'rating'
    dom.textContent = `${textOf(props.label, 'Rating')}: ${'★'.repeat(stars)}${'☆'.repeat(5 - stars)}`
    return { dom }
  },
}

// A component with inline content.
const Kbd: MdxComponentSpec = {
  content: 'inline',
  label: 'Keyboard key',
  render: () => {
    const dom = document.createElement('kbd')
    return { dom, contentDOM: dom }
  },
}

export const components: Record<string, MdxComponentSpec> = {
  Callout,
  Rating,
  Kbd,
}
