import '@/styles/main.scss'
import type { Metadata } from 'next'
import { headers } from 'next/headers'
import { Poppins } from 'next/font/google'
import { Sprites } from '@/ions/Sprites'
import { JsonLd } from '@/ions/JsonLd'
import { Header } from '@/organisms/Header'
import { getLocale } from '@/utils/getLocale/getLocale'
import { navigation, metadataTranslations } from '@/data/translations/layout'
import { AUTHOR, SITE_NAME, SITE_URL } from '@/lib/site'
import { siteJsonLd } from '@/utils/seo/jsonLd'

const poppins = Poppins({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-poppins',
  weight: ['100', '200', '300', '400', '500', '600', '700', '800', '900'],
})

export async function generateMetadata(): Promise<Metadata> {
  const requestHeaders = await headers()
  const locale = getLocale(requestHeaders) as 'pt-BR' | 'en-US'
  const metadata = metadataTranslations[locale]

  // Canonical, hreflang e Open Graph por página vêm de buildMetadata (utils/seo).
  return {
    title: metadata.title,
    description: metadata.description,
    applicationName: SITE_NAME,
    authors: [{ name: AUTHOR.name }],
    creator: AUTHOR.name,
    metadataBase: new URL(SITE_URL),
    robots: { index: true, follow: true },
  }
}
export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  const requestHeaders = await headers()
  const locale = getLocale(requestHeaders) as 'pt-BR' | 'en-US'
  const navigationItems = navigation[locale]
  const { description } = metadataTranslations[locale]

  return (
    <html lang={locale}>
      <body className={poppins.className}>
        <JsonLd data={siteJsonLd(locale, description)} />
        <Header locale={locale} navigationItems={navigationItems} />
        {children}
        <Sprites />
      </body>
    </html>
  )
}
