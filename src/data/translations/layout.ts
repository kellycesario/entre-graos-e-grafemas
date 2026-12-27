import { NavigationItem } from '@/organisms/Footer'
import { ProjectItem, MoreProjectsProps } from '@/organisms/MoreProjects'

export const navigation: Record<'pt-BR' | 'en-US', NavigationItem[]> = {
  'pt-BR': [
    { item: 'Início', href: '/' },
    { item: 'eLinC', href: '/elinc' },
    { item: 'Alegria', href: '/alegria' },
    { item: 'Pesquisas', href: '/pesquisas' },
    { item: 'Parcerias', href: '/parcerias' },
    { item: 'Sobre mim', href: '/sobre-mim' },
    { item: 'Entre em contato', href: '/contato' },
  ],
  'en-US': [
    { item: 'Home', href: '/' },
    { item: 'eLinC', href: '/elinc' },
    { item: 'Alegria', href: '/alegria' },
    { item: 'Research', href: '/pesquisas' },
    { item: 'Partnerships', href: '/parcerias' },
    { item: 'About me', href: '/sobre-mim' },
    { item: 'Get in Touch', href: '/contato' },
  ],
}

export const projectsListTranslations: Record<
  'pt-BR' | 'en-US',
  ProjectItem[]
> = {
  'pt-BR': [
    { projectName: 'eLinC', link: '/elinc', image: '/images/elinc/1.png' },
    {
      projectName: 'Alegria',
      link: '/alegria',
      image: '/images/alegria/1.jpg',
    },
    {
      projectName: 'Minhas demais pesquisas',
      link: '/pesquisas',
      image: '/images/research/2.webp',
    },
    {
      projectName: 'Um pouco mais sobre mim',
      link: '/sobre-mim',
      image: '/images/about/1.webp',
    },
    {
      projectName: 'Minhas parcerias',
      link: '/parcerias',
      image: '/images/partnership/1.webp',
    },
  ],
  'en-US': [
    { projectName: 'eLinC', link: '/elinc', image: '/images/elinc/1.png' },
    {
      projectName: 'Alegria',
      link: '/alegria',
      image: '/images/alegria/1.jpg',
    },
    {
      projectName: 'My research',
      link: '/pesquisas',
      image: '/images/research/2.webp',
    },
    {
      projectName: 'A little bit more about me',
      link: '/sobre-mim',
      image: '/images/about/1.webp',
    },
    {
      projectName: 'Partnerships',
      link: '/parcerias',
      image: '/images/partnership/1.webp',
    },
  ],
}

export const moreProjectsTranslations: Record<
  'pt-BR' | 'en-US',
  MoreProjectsProps
> = {
  'pt-BR': {
    title: 'Entre um gole e outro',
    text: 'Enquanto você toma um café, continue a jornada pelos demais tópicos do site',
    cta: 'Conheça também',
  },
  'en-US': {
    title: 'Between one sip and another',
    text: 'While you enjoy your coffee, continue your journey through the other sections of the site',
    cta: 'Discover more',
  },
}

export const metadataTranslations: Record<
  'pt-BR' | 'en-US',
  Record<string, string>
> = {
  'pt-BR': {
    title: 'Arabie Bezri Hermont | Professora e pesquisadora em Linguística',
    description:
      'Arabie Bezri Hermont é professora de Letras e Pedagogia na PUC Minas e pesquisadora em Linguística, sintaxe e aquisição da linguagem.',
  },
  'en-US': {
    title: 'Arabie Bezri Hermont | Linguistics Professor and Researcher',
    description:
      'Arabie Bezri Hermont teaches Language Arts and Pedagogy at PUC Minas and researches linguistics, syntax, and language acquisition.',
  },
}
