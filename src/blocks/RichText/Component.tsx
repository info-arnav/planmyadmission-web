import { RichText as LexicalRichText } from '@payloadcms/richtext-lexical/react'

import { Reveal } from '@/components/motion/Reveal'
import type { RichTextBlock } from '@/payload-types'
import styles from './styles.module.css'

export function RichTextComponent({ content, theme }: RichTextBlock) {
  return (
    <section
      className={theme === 'dark' ? [styles.section, styles.dark].join(' ') : styles.section}
      data-theme-dark={theme === 'dark' ? '' : undefined}
    >
      <div className={styles.wrap}>
        <Reveal>
          <LexicalRichText data={content} />
        </Reveal>
      </div>
    </section>
  )
}
