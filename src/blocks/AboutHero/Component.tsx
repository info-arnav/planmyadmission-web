import { NumberTicker } from '@/components/motion/NumberTicker'
import { Reveal } from '@/components/motion/Reveal'
import { Stagger, StaggerItem } from '@/components/motion/Stagger'
import { PayloadImage } from '@/components/PayloadImage'
import type { AboutHeroBlock } from '@/payload-types'
import styles from './styles.module.css'

const imageClasses = [
  styles.imageA,
  styles.imageB,
  styles.imageC,
  styles.imageD,
  styles.imageE,
  styles.imageF,
]

const statClasses = [styles.statA, styles.statB, styles.statC]

export function AboutHeroComponent({ eyebrow, heading, subcopy, images, stats }: AboutHeroBlock) {
  return (
    <section className={styles.hero}>
      <div className={styles.wrap}>
        <Stagger className={styles.copy}>
          {eyebrow && (
            <StaggerItem>
              <p className={styles.eyebrow}>{eyebrow}</p>
            </StaggerItem>
          )}
          <StaggerItem>
            <h1 className={styles.heading}>{heading}</h1>
          </StaggerItem>
          {subcopy && (
            <StaggerItem>
              <p className={styles.subcopy}>{subcopy}</p>
            </StaggerItem>
          )}
        </Stagger>

        <div className={styles.bento}>
          {(images ?? []).map((item, index) => (
            <Reveal className={imageClasses[index]} delay={index * 0.05} key={item.id ?? index}>
              <div className={styles.media}>
                <PayloadImage
                  media={item.image}
                  sizes="(max-width: 900px) 50vw, 25vw"
                  priority={index < 2}
                />
              </div>
            </Reveal>
          ))}
          {(stats ?? []).map((stat, index) => (
            <Reveal
              className={statClasses[index]}
              delay={0.22 + index * 0.06}
              key={stat.id ?? stat.label}
            >
              <div className={styles.stat}>
                <NumberTicker
                  className={styles.statValue}
                  value={stat.value}
                  prefix={stat.prefix ?? undefined}
                  suffix={stat.suffix ?? undefined}
                />
                <p className={styles.statLabel}>{stat.label}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
