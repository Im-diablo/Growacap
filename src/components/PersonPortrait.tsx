import { useState, useEffect } from 'react'
import styles from './PersonPortrait.module.css'

export interface PersonPortraitProps {
  name: string
  initials: string
  imageSrc?: string
  imageAlt?: string
  size?: 'md' | 'lg'
  tone?: 'navy' | 'cobalt'
}

/**
 * Architectural portrait frame for team and expert panel members.
 * Renders a crisp framed photograph when `imageSrc` is supplied, and falls
 * back to an editorial monogram plate when no photo is available yet.
 */
function PersonPortrait({
  name,
  initials,
  imageSrc,
  imageAlt,
  size = 'md',
  tone = 'navy',
}: PersonPortraitProps) {
  const [imgFailed, setImgFailed] = useState(false)

  useEffect(() => {
    setImgFailed(false)
  }, [imageSrc])

  const showImage = Boolean(imageSrc) && !imgFailed

  const frameClass = [
    styles.frame,
    size === 'lg' ? styles.sizeLg : styles.sizeMd,
    tone === 'cobalt' ? styles.toneCobalt : styles.toneNavy,
  ].join(' ')

  return (
    <div className={frameClass} aria-hidden={!showImage ? 'true' : undefined}>
      <span className={styles.cornerTopLeft} aria-hidden="true" />
      <span className={styles.cornerBottomRight} aria-hidden="true" />

      {showImage ? (
        <img
          src={imageSrc}
          alt={imageAlt ?? `${name} portrait`}
          className={styles.image}
          width={size === 'lg' ? 120 : 88}
          height={size === 'lg' ? 120 : 88}
          loading="lazy"
          onError={() => setImgFailed(true)}
        />
      ) : (
        <div className={styles.monogramPlate}>
          <span className={styles.monogram}>{initials}</span>
        </div>
      )}
    </div>
  )
}

export default PersonPortrait
