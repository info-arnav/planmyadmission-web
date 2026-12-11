import { RichText } from '@payloadcms/richtext-lexical/react'

import { Reveal } from '@/components/motion/Reveal'
import { PayloadImage } from '@/components/PayloadImage'
import type { MediaFeatureBlock } from '@/payload-types'
import styles from './styles.module.css'

export function MediaFeatureComponent({
  eyebrow,
  heading,
  content,
  quote,
  image,
  imagePosition,
  tone,
}: MediaFeatureBlock) {
  const imageFirst = imagePosition === 'left'

  return (
    <section className={`${styles.section} ${tone === 'tinted' ? styles.tinted : ''}`}>
      <div className={styles.wrap}>
        <div className={`${styles.split} ${imageFirst ? styles.imageFirst : ''}`}>
          <div className={styles.copy}>
            {eyebrow && (
              <Reveal>
                <p className={styles.eyebrow}>{eyebrow}</p>
              </Reveal>
            )}
            <Reveal delay={0.08}>
              <h2 className={styles.heading}>{heading}</h2>
            </Reveal>
            {quote && (
              <Reveal delay={0.12}>
                <p className={styles.quote}>{quote}</p>
              </Reveal>
            )}
            <Reveal delay={0.16}>
              <div className={styles.richText}>
                <RichText data={content} />
              </div>
            </Reveal>
          </div>
          <Reveal delay={0.1} className={styles.visual}>
            <div className={styles.media}>
              <PayloadImage media={image} sizes="(max-width: 900px) 100vw, 50vw" />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
