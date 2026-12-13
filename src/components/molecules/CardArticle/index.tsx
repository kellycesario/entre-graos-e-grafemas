import Link from 'next/link'
import { Tag } from '@/atoms/Tag'
import { limitText } from '@/utils/limitText/limitText'
import { localizePath } from '@/utils/localePaths/localePaths'
import styles from './styles.module.scss'

export interface CardProps {
  image?: { url?: string } | null
  tag?: string
  title?: string
  description?: string
  slug?: string
  project?: 'elinc' | 'alegria' | 'pesquisas'
  className?: string
  locale: 'pt-BR' | 'en-US'
}

export const CardArticle = ({
  image,
  tag,
  title,
  description,
  slug = '#',
  project,
  className,
  locale,
}: CardProps) => {
  const cardStyle = [styles.card, project, className].join(' ')

  const projectSlug = (project: string | undefined) => {
    switch (project) {
      case 'pesquisas':
        return locale === 'pt-BR' ? 'pesquisas' : 'research'
      case 'elinc':
        return 'elinc'
      case 'alegria':
        return 'alegria'
      default:
        return ''
    }
  }

  const projectTranslated = projectSlug(project)

  return (
    <Link
      href={localizePath(`/${projectTranslated}/${slug}`, locale)}
      className={cardStyle}
    >
      <article
        className={styles.card__image}
        style={{ backgroundImage: image?.url ? `url(${image.url})` : 'none' }}
      />
      <div className={styles.card__textContainer}>
        <Tag backgroundColor="white" color="gunmetal" hasBackgroundColor={true}>
          {tag}
        </Tag>
        <div className={styles.card__heading}>
          <p className={styles.card__title}>{limitText(title ?? '', 127)}</p>
          <p className={styles.card__text}>
            {limitText(description ?? '', 215)}
          </p>
        </div>
      </div>
    </Link>
  )
}
