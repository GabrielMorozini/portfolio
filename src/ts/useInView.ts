import { ref, onMounted, onBeforeUnmount } from 'vue'

interface UseInViewOptions extends IntersectionObserverInit {
    once?: boolean
}

export function useInView({ once = false, ...observerOptions }: UseInViewOptions = {}) {
    const target = ref<HTMLElement | null>(null)
    const isVisible = ref(false)

    let observer: IntersectionObserver | null = null

    onMounted(() => {
        if (!target.value) return

        observer = new IntersectionObserver(
            (entries) => {
                const entry = entries[0]
                if (!entry) return

                if (entry.isIntersecting) {
                    isVisible.value = true
                    if (once) observer?.disconnect()
                } else if (!once) {
                    isVisible.value = false
                }
            },
            { threshold: 0.1, rootMargin: '0px 0px -10% 0px', ...observerOptions }
        )

        observer.observe(target.value)
    })

    onBeforeUnmount(() => observer?.disconnect())

    return { target, isVisible }
}