import type { CSSProperties, ImgHTMLAttributes } from 'react'

export interface ImageProps extends Omit<ImgHTMLAttributes<HTMLImageElement>, 'src'> {
  src: string
  alt: string
  fill?: boolean
  /** Accepted for call-site compatibility; they have no effect on a plain img. */
  priority?: boolean
  unoptimized?: boolean
  quality?: number
  placeholder?: string
}

/** A plain <img>. `fill` fills the nearest positioned parent. */
export default function Image({
  fill,
  priority,
  unoptimized: _u,
  quality: _q,
  placeholder: _p,
  style,
  sizes: _sizes,
  ...rest
}: ImageProps) {
  const fillStyle: CSSProperties | undefined = fill
    ? { position: 'absolute', inset: 0, width: '100%', height: '100%' }
    : undefined
  return (
    <img
      loading={priority ? 'eager' : 'lazy'}
      decoding="async"
      style={{ ...fillStyle, ...style }}
      {...rest}
    />
  )
}
