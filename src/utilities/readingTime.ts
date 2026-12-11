import type { Post } from '@/payload-types'

type LexicalNode = { text?: string; children?: LexicalNode[] }

const extractText = (node: LexicalNode): string =>
  typeof node.text === 'string'
    ? node.text
    : Array.isArray(node.children)
      ? node.children.map(extractText).join(' ')
      : ''

export function estimateReadingTime(content: Post['content'], wordsPerMinute = 200): number {
  if (!content?.root) return 1
  const words = extractText(content.root as LexicalNode)
    .trim()
    .split(/\s+/)
    .filter(Boolean).length
  return Math.max(1, Math.round(words / wordsPerMinute))
}
