import { useState } from 'react'

/**
 * StarRating — Reusable 5-star rating component (no emoji, SVG stars)
 * Props:
 *   name       – field name for react-hook-form
 *   label      – label text (optional)
 *   setValue   – react-hook-form setValue fn
 *   error      – validation error message
 *   size       – 'sm' | 'lg'
 *   required   – bool
 *   watchValue – current watched value
 */
export default function StarRating({
  name,
  label,
  setValue,
  error,
  size = 'sm',
  required = false,
  watchValue,
}) {
  const [hovered, setHovered] = useState(0)
  const current = watchValue || 0

  const starPx = size === 'lg' ? 36 : 18
  const gap = size === 'lg' ? 'gap-2' : 'gap-1'

  const handleClick = (val) => {
    setValue(name, val, { shouldValidate: true })
  }

  return (
    <div className={`flex flex-col ${size === 'lg' ? 'items-center gap-3' : 'items-end gap-0.5'}`}>
      {label && (
        <span className={`font-outfit text-navy/80 ${size === 'lg' ? 'text-center text-base font-medium' : 'text-sm'}`}>
          {label}
          {required && <span className="text-red-400 ml-0.5">*</span>}
        </span>
      )}

      <div className={`flex items-center ${gap}`}>
        {[1, 2, 3, 4, 5].map((star) => {
          const active = star <= (hovered || current)
          return (
            <button
              key={star}
              type="button"
              id={`${name}-star-${star}`}
              className="cursor-pointer transition-transform duration-150 hover:scale-110 active:scale-95"
              onMouseEnter={() => setHovered(star)}
              onMouseLeave={() => setHovered(0)}
              onClick={() => handleClick(star)}
              aria-label={`Rate ${star} out of 5`}
            >
              <svg
                width={starPx}
                height={starPx}
                viewBox="0 0 24 24"
                fill={active ? '#f0b429' : 'none'}
                stroke={active ? '#f0b429' : '#d1d5db'}
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                style={{ transition: 'fill 0.15s, stroke 0.15s' }}
              >
                <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
              </svg>
            </button>
          )
        })}
      </div>

      {error && (
        <p className="text-red-500 text-xs font-outfit mt-1">{error}</p>
      )}
    </div>
  )
}
