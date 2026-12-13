import Link from 'next/link'
import { IconChevronRight } from '@tabler/icons-react'
import { EN_PREFIX, isEnglishPath } from '@/utils/localePaths/localePaths'
import styles from './styles.module.scss'

export interface BreadcrumbItem {
  label: string
  path: string
  isCustomLabel?: boolean
}

interface BreadcrumbProps {
  pathname: string
  locale: 'pt-BR' | 'en-US'
  lastItemLabel?: string | null
}

export const Breadcrumb = ({
  pathname,
  locale,
  lastItemLabel,
}: BreadcrumbProps) => {
  const createBreadcrumbItems = (path: string) => {
    const isEnglish = isEnglishPath(path)
    const base = isEnglish ? EN_PREFIX : ''
    const segments = path
      .split('/')
      .filter(Boolean)
      .slice(isEnglish ? 1 : 0)
    const items: BreadcrumbItem[] = [
      {
        label: locale === 'pt-BR' ? 'Início' : 'Home',
        path: base || '/',
      },
    ]

    const customLabel = lastItemLabel?.trim()

    segments.forEach((segment, index) => {
      const isLast = index === segments.length - 1
      const label = segment.replace(/-/g, ' ')
      const formattedLabel =
        isLast && customLabel
          ? customLabel
          : label.charAt(0).toUpperCase() + label.slice(1).toLowerCase()
      const fullPath = base + '/' + segments.slice(0, index + 1).join('/')
      items.push({
        label: formattedLabel,
        path: fullPath,
        isCustomLabel: Boolean(isLast && customLabel),
      })
    })

    return items
  }

  const items = createBreadcrumbItems(pathname)

  return (
    <nav className={styles.breadcrumb}>
      <ul className={styles.breadcrumb__list}>
        {items.map((item, index) => (
          <li
            key={`${item.path}-${index}`}
            className={`${styles.breadcrumb__item} ${item.isCustomLabel ? styles['breadcrumb__item--custom'] : ''}`}
          >
            <Link
              href={item.path}
              className={
                index === items.length - 1 ? styles.breadcrumb__lastItem : ''
              }
            >
              {item.label}
            </Link>
            {index < items.length - 1 && <IconChevronRight size={12} />}
          </li>
        ))}
      </ul>
    </nav>
  )
}
