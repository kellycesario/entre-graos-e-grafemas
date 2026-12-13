import Image from 'next/image'
import {
  documentToReactComponents,
  Options,
} from '@contentful/rich-text-react-renderer'
import {
  IconDownload,
  IconExternalLink,
  IconFileTypePdf,
} from '@tabler/icons-react'
import { GalleryV1 } from '@/organisms/GalleryV1'
import { GalleryV2 } from '@/organisms/GalleryV2'
import styles from './styles.module.scss'

interface ContentfulAsset {
  sys?: { id?: string }
  url?: string
  title?: string
  description?: string
  contentType?: string
  fileName?: string
  size?: number
  width?: number
  height?: number
}

interface RichTextProps {
  content: any
  className?: string
  imagesV1: any[]
  imagesV2: any[]
  hasImagesV1?: boolean
  hasImagesV2?: boolean
  locale?: 'pt-BR' | 'en-US'
}

function buildAssetMap(content: any): Map<string, ContentfulAsset> {
  const map = new Map<string, ContentfulAsset>()
  const blocks: ContentfulAsset[] = content?.links?.assets?.block || []
  const hyperlinks: ContentfulAsset[] =
    content?.links?.assets?.hyperlink || []

  for (const asset of [...blocks, ...hyperlinks]) {
    if (asset?.sys?.id) {
      map.set(asset.sys.id, asset)
    }
  }
  return map
}

function normalizeAssetUrl(url: string): string {
  return url.startsWith('//') ? `https:${url}` : url
}

function formatFileSize(bytes?: number): string {
  if (!bytes || bytes <= 0) return ''
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
}

export const RichText = ({
  content,
  className,
  imagesV1,
  imagesV2,
  hasImagesV1,
  hasImagesV2,
  locale = 'pt-BR',
}: RichTextProps) => {
  const richTextStyle = [styles.richText, className].join(' ')
  const assetMap = buildAssetMap(content)

  const renderOptions: Options = {
    renderNode: {
      'embedded-asset-block': (node) => {
        const assetId = node.data?.target?.sys?.id
        const asset = assetId ? assetMap.get(assetId) : undefined
        if (!asset?.url) return null

        const assetUrl = normalizeAssetUrl(asset.url)
        const label = asset.title || asset.fileName || 'Documento'
        const isPdf =
          asset.contentType === 'application/pdf' ||
          assetUrl.toLowerCase().split('?')[0].endsWith('.pdf')

        if (isPdf) {
          const sizeLabel = formatFileSize(asset.size)
          return (
            <div className={styles.richText__pdfCard}>
              <div className={styles.richText__pdfHeader}>
                <div className={styles.richText__pdfInfo}>
                  <IconFileTypePdf
                    size={28}
                    className={styles.richText__pdfIcon}
                  />
                  <div>
                    <p className={styles.richText__pdfTitle}>{label}</p>
                    {sizeLabel && (
                      <span className={styles.richText__pdfMeta}>
                        PDF • {sizeLabel}
                      </span>
                    )}
                  </div>
                </div>
                <div className={styles.richText__pdfActions}>
                  <a
                    href={assetUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.richText__pdfButton}
                  >
                    <IconExternalLink size={18} />
                    <span>{locale === 'pt-BR' ? 'Abrir PDF' : 'Open PDF'}</span>
                  </a>
                  <a
                    href={assetUrl}
                    download={asset.fileName || true}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.richText__pdfButtonSecondary}
                  >
                    <IconDownload size={18} />
                    <span>{locale === 'pt-BR' ? 'Baixar' : 'Download'}</span>
                  </a>
                </div>
              </div>
              <iframe
                src={assetUrl}
                title={label}
                className={styles.richText__pdfViewer}
              />
            </div>
          )
        }

        if (asset.contentType?.startsWith('image/')) {
          return (
            <Image
              src={assetUrl}
              alt={asset.description || label}
              width={asset.width || 1106}
              height={asset.height || 600}
              className={styles.richText__embeddedImage}
            />
          )
        }

        return (
          <a
            href={assetUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.richText__pdfButton}
          >
            <IconDownload size={18} />
            <span>{label}</span>
          </a>
        )
      },
      'asset-hyperlink': (node, children) => {
        const assetId = node.data?.target?.sys?.id
        const asset = assetId ? assetMap.get(assetId) : undefined
        if (!asset?.url) return <>{children}</>

        return (
          <a
            href={normalizeAssetUrl(asset.url)}
            target="_blank"
            rel="noopener noreferrer"
          >
            {children}
          </a>
        )
      },
    },
  }

  return (
    <div className={richTextStyle}>
      <div className={styles.richText__text}>
        {content?.json &&
          documentToReactComponents(content.json, renderOptions)}
      </div>

      {hasImagesV1 && (
        <GalleryV1 images={imagesV1} hasImages={hasImagesV1} locale={locale} />
      )}
      {hasImagesV2 && (
        <GalleryV2 images={imagesV2} hasImages={hasImagesV2} locale={locale} />
      )}
    </div>
  )
}
