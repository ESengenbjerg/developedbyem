import { useEffect, useState } from 'react'

// `ids` must be in page order: when the page is scrolled to the very bottom,
// the last id wins, even if it is too short to ever be "the most visible"
// (that is the footer/contact section).
export function useActiveSection(ids: readonly string[]) {
  const [activeId, setActiveId] = useState<string | null>(null)

  useEffect(() => {
    function update() {
      let maxVisible = 0
      let active: string | null = null

      for (const id of ids) {
        const element = document.getElementById(id)
        if (!element) continue

        const rect = element.getBoundingClientRect()
        const visibleTop = Math.max(rect.top, 0)
        const visibleBottom = Math.min(rect.bottom, window.innerHeight)
        const visibleHeight = Math.max(0, visibleBottom - visibleTop)

        if (visibleHeight > maxVisible) {
          maxVisible = visibleHeight
          active = id
        }
      }

      const scrolledToBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2

      if (scrolledToBottom) {
        active = ids[ids.length - 1]
      }

      // Nothing visible (e.g. during resize): keep the previous highlight.
      if (active) setActiveId(active)
    }

    update()
    window.addEventListener('scroll', update)
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [ids])

  return activeId
}
