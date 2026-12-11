import Image from 'next/image'

import { ScrollVelocityMarquee } from '@/components/motion/ScrollVelocityMarquee'
import { SlideButton } from '@/components/motion/SlideButton'
import { Stagger, StaggerItem } from '@/components/motion/Stagger'
import type { HeroBlock, Media } from '@/payload-types'
import styles from './styles.module.css'

const isMedia = (m: unknown): m is Media => typeof m === 'object' && m !== null && 'url' in m

export function HeroComponent(props: HeroBlock) {
  const { eyebrow, headlinePre, headlineHighlight, headlinePost, subcopy, buttons, media } = props
  const images = (media ?? []).filter(isMedia)

  return (
    <section className={styles.hero} data-theme-dark>
      <div className={styles.glow1} aria-hidden="true" />
      <div className={styles.glow2} aria-hidden="true" />
      <div className={styles.wrap}>
        <Stagger className={styles.copy}>
          {eyebrow && (
            <StaggerItem>
              <p className={styles.eyebrow}>{eyebrow}</p>
            </StaggerItem>
          )}
          <StaggerItem>
            <h1>
              {headlinePre}
              {headlineHighlight && <span className={styles.grad}>{headlineHighlight}</span>}
              {headlinePost}
            </h1>
          </StaggerItem>
          {subcopy && (
            <StaggerItem>
              <p className={styles.sub}>{subcopy}</p>
            </StaggerItem>
          )}
          {buttons && buttons.length > 0 && (
            <StaggerItem>
              <div className={styles.ctaRow}>
                {buttons.map((b) => (
                  <SlideButton key={b.id} href={b.url} variant={b.variant ?? 'gradient'}>
                    {b.label}
                  </SlideButton>
                ))}
              </div>
            </StaggerItem>
          )}
        </Stagger>
      </div>
      {images.length >= 3 && (
        <div className={styles.wall} aria-hidden="true">
          {[0, 1, 2].map((col) => (
            <ScrollVelocityMarquee key={col} axis="y" speed={26 - col * 3} reverse={col === 1}>
              {images
                .filter((_, i) => i % 3 === col)
                .map((img) => (
                  <div className={styles.card} key={img.id}>
                    <Image
                      src={img.url ?? ''}
                      alt=""
                      fill
                      sizes="20vw"
                      style={{ objectFit: 'cover' }}
                    />
                  </div>
                ))}
            </ScrollVelocityMarquee>
          ))}
        </div>
      )}
      {images.length >= 3 && (
        <div className={styles.strip} aria-hidden="true">
          {[0, 1].map((row) => (
            <ScrollVelocityMarquee
              key={row}
              axis="x"
              speed={row === 0 ? 24 : 19}
              reverse={row === 1}
              className={row === 1 ? styles.stripRow : undefined}
            >
              {images
                .filter((_, i) => i % 2 === row)
                .map((img) => (
                  <div className={styles.mcard} key={img.id}>
                    <Image
                      src={img.url ?? ''}
                      alt=""
                      fill
                      sizes="156px"
                      style={{ objectFit: 'cover' }}
                    />
                  </div>
                ))}
            </ScrollVelocityMarquee>
          ))}
        </div>
      )}
    </section>
  )
}
