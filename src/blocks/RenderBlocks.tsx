import { AboutHeroComponent } from './AboutHero/Component'
import { CTAComponent } from './CTA/Component'
import { HeroComponent } from './Hero/Component'
import { MediaFeatureComponent } from './MediaFeature/Component'
import { RichTextComponent } from './RichText/Component'
import { StatsComponent } from './Stats/Component'
import type { Page } from '@/payload-types'

type LayoutBlock = NonNullable<Page['layout']>[number]

export function RenderBlocks({ blocks }: { blocks?: Page['layout'] }) {
  if (!blocks?.length) return null
  return (
    <>
      {blocks.map((block: LayoutBlock) => {
        switch (block.blockType) {
          case 'hero':
            return <HeroComponent key={block.id} {...block} />
          case 'stats':
            return <StatsComponent key={block.id} {...block} />
          case 'richText':
            return <RichTextComponent key={block.id} {...block} />
          case 'cta':
            return <CTAComponent key={block.id} {...block} />
          case 'aboutHero':
            return <AboutHeroComponent key={block.id} {...block} />
          case 'mediaFeature':
            return <MediaFeatureComponent key={block.id} {...block} />
          default:
            return null
        }
      })}
    </>
  )
}
