import { useState } from 'react'
import './CenterGallery.css'

export default function CenterGallery({ images }: { images: string[] }) {
  const [active, setActive] = useState(1)
  const n = images.length
  const order = [(active - 1 + n) % n, active, (active + 1) % n]
  return (
    <div className="center-gallery">
      <div className="center-gallery__track">
        {order.map((i, pos) => (
          <button key={`${i}-${pos}`} className={`center-gallery__item${pos === 1 ? ' is-active' : ''}`} onClick={() => setActive(i)} aria-label={`image ${i + 1}`}>
            <img loading="lazy" decoding="async" src={images[i]} alt="" />
          </button>
        ))}
      </div>
      <div className="center-gallery__dots">
        {images.map((_, i) => (
          <button key={i} onClick={() => setActive(i)} aria-label={`image ${i + 1}`} className={i === active ? 'is-active' : ''} />
        ))}
      </div>
    </div>
  )
}
