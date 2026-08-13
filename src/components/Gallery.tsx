import { useEffect, useState } from 'react'

interface Props {
  images: string[]
  alt: string
}

export default function Gallery({ images, alt }: Props) {
  const [index, setIndex] = useState<number | null>(null)

  useEffect(() => {
    if (index === null) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIndex(null)
      if (e.key === 'ArrowRight') setIndex((i) => (i === null ? 0 : (i + 1) % images.length))
      if (e.key === 'ArrowLeft') setIndex((i) => (i === null ? 0 : (i - 1 + images.length) % images.length))
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [index, images.length])

  return (
    <>
      <div className="gallery">
        {images.map((src, i) => (
          <button key={src} type="button" onClick={() => setIndex(i)} aria-label={`Open image ${i + 1}`}>
            <img src={src} alt={`${alt} ${i + 1}`} />
          </button>
        ))}
      </div>
      {index !== null && (
        <div className="lightbox" role="dialog" aria-modal="true">
          <button className="close" type="button" onClick={() => setIndex(null)} aria-label="Close">
            ×
          </button>
          <button
            className="nav-btn prev"
            type="button"
            onClick={() => setIndex((i) => (i === null ? 0 : (i - 1 + images.length) % images.length))}
            aria-label="Previous"
          >
            ‹
          </button>
          <img src={images[index]} alt={`${alt} ${index + 1}`} />
          <button
            className="nav-btn next"
            type="button"
            onClick={() => setIndex((i) => (i === null ? 0 : (i + 1) % images.length))}
            aria-label="Next"
          >
            ›
          </button>
        </div>
      )}
    </>
  )
}
