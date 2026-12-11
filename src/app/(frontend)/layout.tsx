import type { Metadata } from 'next'
import { Inter, Montserrat } from 'next/font/google'
import React from 'react'

import { Footer } from '@/components/layout/Footer'
import { Header } from '@/components/layout/Header'
import { JsonLd } from '@/components/JsonLd'
import { organizationSchema } from '@/seo/schema/organization'
import { websiteSchema } from '@/seo/schema/website'
import { getSiteGlobals } from '@/utilities/getGlobals'
import './styles.css'

const inter = Inter({ subsets: ['latin'], variable: '--font-display' })
const montserrat = Montserrat({ subsets: ['latin'], variable: '--font-text' })

const serverURL = process.env.NEXT_PUBLIC_SERVER_URL || 'http://localhost:3000'
export const dynamic = 'force-dynamic'

export async function generateMetadata(): Promise<Metadata> {
  const { settings } = await getSiteGlobals()
  const image =
    typeof settings.defaultMeta?.image === 'object'
      ? settings.defaultMeta.image?.sizes?.og?.url
      : null
  return {
    metadataBase: new URL(serverURL),
    title: {
      template: `%s | ${settings.siteName}`,
      default: settings.defaultMeta?.title || settings.siteName,
    },
    description: settings.defaultMeta?.description || undefined,
    openGraph: {
      type: 'website',
      siteName: settings.siteName,
      ...(image ? { images: [{ url: image, width: 1200, height: 630 }] } : {}),
    },
    twitter: {
      card: 'summary_large_image',
    },
  }
}

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const { header, footer, settings } = await getSiteGlobals()
  return (
    <html lang="en" className={[inter.variable, montserrat.variable].join(' ')}>
      <head>
        <noscript>
          <style>{`[data-reveal]{opacity:1!important;transform:none!important}`}</style>
        </noscript>
      </head>
      <body>
        <JsonLd data={organizationSchema(settings)} />
        <JsonLd data={websiteSchema(settings.siteName)} />
        <Header siteName={settings.siteName} navItems={header.navItems ?? []} cta={header.cta} />
        <main>{children}</main>
        <Footer footer={footer} settings={settings} />
      </body>
    </html>
  )
}
