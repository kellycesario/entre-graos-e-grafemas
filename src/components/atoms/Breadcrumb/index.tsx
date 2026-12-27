import Link from 'next/link'
import { IconChevronRight } from '@tabler/icons-react'
import {
  toInternalPath,
  type Locale,
} from '@/utils/localePaths/localePaths'
import styles from './styles.module.scss'

export interface BreadcrumbItem {
  label: string
  path: string
  isCustomLabel?: boolean
}

interface BreadcrumbProps {
  pathname: string
  locale: Locale
  lastItemLabel?: string | null
}

export const Breadcrumb = ({
  pathname,
  locale,
  lastItemLabel,
}: BreadcrumbProps) => {
  const createBreadcrumbItems = (path: string) => {
    const internalPath = toInternalPath(path)
    const segments = internalPath
      .split('/')
      .filter(Boolean)
    const items: BreadcrumbItem[] = [
      {
        label: locale === 'pt-BR' ? 'Início' : 'Home',
        path: '/',
      },
    ]

    const customLabel = lastItemLabel?.trim()
    const englishLabels: Record<string, string> = {
      pesquisas: 'Research',
      parcerias: 'Partnerships',
      'sobre-mim': 'About me',
      contato: 'Contact',
    }

    segments.forEach((segment, index) => {
      const isLast = index === segments.length - 1
      const label = segment.replace(/-/g, ' ')
      const defaultLabel =
        locale === 'en-US' && englishLabels[segment]
          ? englishLabels[segment]
          : label.charAt(0).toUpperCase() + label.slice(1).toLowerCase()
      const formattedLabel =
        isLast && customLabel
          ? customLabel
          : defaultLabel
      const fullPath = '/' + segments.slice(0, index + 1).join('/')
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
