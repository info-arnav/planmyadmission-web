import { unstable_cache } from 'next/cache'

import { getPayload } from './getPayload'

export const getSiteGlobals = unstable_cache(
  async () => {
    const payload = await getPayload()
    const [header, footer, settings] = await Promise.all([
      payload.findGlobal({ slug: 'header' }),
      payload.findGlobal({ slug: 'footer' }),
      payload.findGlobal({ slug: 'site-settings' }),
    ])
    return { header, footer, settings }
  },
  ['site-globals'],
  { tags: ['global-header', 'global-footer', 'global-site-settings'] },
)
