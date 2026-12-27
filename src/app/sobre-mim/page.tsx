import type { Metadata } from 'next'
import { headers } from 'next/headers'
import { getAllEntries, getEntry } from '@/api/contentful'
import { Hero } from '@/organisms/Hero'
import { AboutMe } from '@/organisms/AboutMe'
import { RecentVideosWrapper } from '@/organisms/RecentVideosWrapper'
import { Curiosities } from '@/organisms/Curiosities'
import { Footer } from '@/organisms/Footer'
import { getLocale } from '@/utils/getLocale/getLocale'
import { buildMetadata } from '@/utils/seo/buildMetadata'
import { navigation } from '@/data/translations/layout'
import { AUTHOR } from '@/lib/site'
import {
  recentVideosWrapperTranslations,
  heroTranslations,
} from '@/data/translations/sobre-mim'

export async function generateMetadata(): Promise<Metadata> {
  const requestHeaders = await headers()
  const locale = getLocale(requestHeaders) as 'pt-BR' | 'en-US'

  return buildMetadata({
    title:
      locale === 'pt-BR'
        ? `${AUTHOR.name}: trajetória acadêmica e pesquisas`
        : `${AUTHOR.name}: academic background and research`,
    description:
      locale === 'pt-BR'
        ? `Conheça a trajetória de ${AUTHOR.name}, professora de Letras e Pedagogia na PUC Minas e doutora pela UFRJ, com pesquisas em Linguística.`
        : `Meet ${AUTHOR.name}, a professor at PUC Minas with a PhD from UFRJ and research in Linguistics.`,
    path: '/sobre-mim',
    locale,
  })
}

export default async function AboutMePage() {
  const requestHeaders = await headers()
  const locale = getLocale(requestHeaders) as 'pt-BR' | 'en-US'

  const hero = heroTranslations[locale]
  const videosWrapper = recentVideosWrapperTranslations[locale]
  const navigationItems = navigation[locale]

  const curiosities = await getAllEntries('curiosity')
  const videos = await getAllEntries('video', 5, false, false, locale)
  const aboutMe = (await getEntry('aboutMe', 1, false, locale)) || {}

  return (
    <>
      <main>
        <Hero
          title={hero.title}
          text={hero.text}
          firstButtonLabel={hero.firstButtonLabel}
          secondButtonLabel={hero.secondButtonLabel}
          video="/videos/coffee-06.mp4"
          hasBreadcrumb={true}
          locale={locale}
        />
        {aboutMe?.title && aboutMe?.content && (
          <AboutMe
            title={aboutMe.title}
            image={aboutMe?.image?.image ? aboutMe.image.image.url : null}
            imageDescription={aboutMe?.image?.imageDescription}
            content={aboutMe?.content}
            locale={locale}
          />
        )}
        {videos?.length > 0 && (
          <RecentVideosWrapper
            title={videosWrapper.title}
            text={videosWrapper.text}
            maxResults={5}
            videos={videos}
            buttonLabel={videosWrapper.buttonLabel}
          />
        )}
        {curiosities?.length > 0 && (
          <Curiosities curiosities={curiosities} locale={locale} />
        )}
      </main>
      <Footer
        hasCTA={true}
        backgroundImage="/images/coffee/3.png"
        backgroundColor="#5C6B6B"
        navigationItems={navigationItems}
        locale={locale}
      />
    </>
  )
}
