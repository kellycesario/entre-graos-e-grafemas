type Image = {
  image?: {
    url?: string
  } | null
  imageDescription?: string | null
}

type Gallery = {
  imageCollection?: {
    items?: (Image | null)[]
  } | null
}

const extractImages = (
  gallery?: Gallery | null
): { image: string; imageDescription: string }[] => {
  return (
    gallery?.imageCollection?.items
      ?.filter((item): item is Image & { image: { url: string } } =>
        Boolean(item?.image?.url)
      )
      .map((item) => ({
        image: item.image.url,
        imageDescription: item.imageDescription ?? '',
      })) || []
  )
}

const hasImages = (gallery?: Gallery | null): boolean => {
  const images = extractImages(gallery)
  return images.length > 0
}

export { extractImages, hasImages }
