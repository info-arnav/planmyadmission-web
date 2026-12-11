import { Reveal } from '@/components/motion/Reveal'
import { SlideButton } from '@/components/motion/SlideButton'
import type { CTABlock } from '@/payload-types'
import styles from './styles.module.css'

export function CTAComponent({ heading, subcopy, buttons }: CTABlock) {
  return (
    <section className={styles.cta} data-theme-dark>
      <div className={styles.blueprint} aria-hidden="true" />
      <div className={styles.glow} aria-hidden="true" />
      <div className={styles.inner}>
        <Reveal>
          <h2 className={styles.heading}>{heading}</h2>
        </Reveal>
        {subcopy && (
          <Reveal delay={0.1}>
            <p className={styles.sub}>{subcopy}</p>
          </Reveal>
        )}
        {buttons && buttons.length > 0 && (
          <Reveal delay={0.2}>
            <div className={styles.row}>
              {buttons.map((b) => (
                <SlideButton key={b.id} href={b.url} variant={b.variant ?? 'light'}>
                  {b.label}
                </SlideButton>
              ))}
            </div>
          </Reveal>
        )}
      </div>
    </section>
  )
}
