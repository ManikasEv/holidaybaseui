import { useEffect, useState } from 'react'

/**
 * Returns whether the navbar should be visible.
 * Hidden while scrolling down past a threshold; shown on scroll up or at top.
 */
export function useScrollDirection(threshold = 80) {
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    let lastY = window.scrollY
    let ticking = false

    const onScroll = () => {
      const currentY = window.scrollY

      if (!ticking) {
        window.requestAnimationFrame(() => {
          if (currentY < threshold) {
            setVisible(true)
          } else if (currentY > lastY + 4) {
            setVisible(false)
          } else if (currentY < lastY - 4) {
            setVisible(true)
          }
          lastY = currentY
          ticking = false
        })
        ticking = true
      }
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [threshold])

  return visible
}
