import { onMounted, onUnmounted, type Ref } from 'vue'

export function useInfiniteScroll(
  callback: () => void,
  options: {
    threshold?: number
    root?: Element | null
    rootMargin?: string
  } = {}
) {
  const { threshold = 0.8, root = null, rootMargin = '0px' } = options

  let observer: IntersectionObserver | null = null

  const observe = (element: Element) => {
    if (observer) {
      observer.disconnect()
    }

    observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            callback()
          }
        })
      },
      {
        root,
        rootMargin,
        threshold,
      }
    )

    observer.observe(element)
  }

  onUnmounted(() => {
    if (observer) {
      observer.disconnect()
    }
  })

  return { observe }
}

