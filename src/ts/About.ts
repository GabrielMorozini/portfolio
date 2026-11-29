import { defineComponent, ref, computed, onMounted, onBeforeUnmount } from 'vue'

import egoInitial from '../assets/images/art/pixelart/default.png'
import egoLookRight from '../assets/images/art/pixelart/right.png'
import egoLookLeft from '../assets/images/art/pixelart/left.png'
import egoWear from '../assets/images/art/pixelart/animacao/wear.gif'
import egoFinal from '../assets/images/art/pixelart/glass.png'
import egoUnwear from '../assets/images/art/pixelart/animacao/unwear.gif'

const WEAR_DURATION = 2400
const UNWEAR_DURATION = 2400
const DEAD_ZONE = 0.1
const PRELOAD_DELAY = 1500

type State = 'idle' | 'wearing' | 'worn' | 'unwearing'
type Look = 'center' | 'left' | 'right'

const lookImages: Record<Look, string> = {
    center: egoInitial,
    left: egoLookLeft,
    right: egoLookRight,
}

export default defineComponent({
    name: 'About',
    setup() {
        const state = ref<State>('idle')
        const look = ref<Look>('center')
        const gifKey = ref<number>(0)
        const egoImg = ref<HTMLImageElement | null>(null)

        let timer: ReturnType<typeof setTimeout> | undefined
        let preloadTimer: ReturnType<typeof setTimeout> | undefined
        let frame = 0
        let pointerX = 0

        const egoSrc = computed<string>(() => {
            switch (state.value) {
                case 'wearing':
                    return `${egoWear}?t=${gifKey.value}`
                case 'worn':
                    return egoFinal
                case 'unwearing':
                    return `${egoUnwear}?t=${gifKey.value}`
                default:
                    return lookImages[look.value]
            }
        })

        const buttonLabel = computed<string>(() => {
            switch (state.value) {
                case 'idle':
                    return 'Become cool'
                case 'worn':
                    return 'Become normal'
                default:
                    return '...'
            }
        })

        const isBusy = computed<boolean>(
            () => state.value === 'wearing' || state.value === 'unwearing'
        )

        const updateLook = (): void => {
            frame = 0
            if (state.value !== 'idle' || !egoImg.value) return

            const rect = egoImg.value.getBoundingClientRect()
            const offset = pointerX - (rect.left + rect.width / 2)
            const limit = window.innerWidth * DEAD_ZONE

            let next: Look = 'center'
            if (offset < -limit) next = 'left'
            else if (offset > limit) next = 'right'

            if (next !== look.value) look.value = next
        }

        const handleMouseMove = (event: MouseEvent): void => {
            if (state.value !== 'idle') return
            pointerX = event.clientX
            if (!frame) frame = requestAnimationFrame(updateLook)
        }

        const preloadImages = (): void => {
            ;[egoLookLeft, egoLookRight, egoFinal].forEach((src) => {
                new Image().src = src
            })
        }

        onMounted(() => {
            window.addEventListener('mousemove', handleMouseMove, { passive: true })
            preloadTimer = setTimeout(preloadImages, PRELOAD_DELAY)
        })

        onBeforeUnmount(() => {
            window.removeEventListener('mousemove', handleMouseMove)
            if (frame) cancelAnimationFrame(frame)
            if (timer) clearTimeout(timer)
            if (preloadTimer) clearTimeout(preloadTimer)
        })

        const toggle = (): void => {
            if (isBusy.value) return

            gifKey.value = Date.now()

            if (state.value === 'idle') {
                state.value = 'wearing'
                timer = setTimeout(() => {
                    state.value = 'worn'
                }, WEAR_DURATION)
            } else if (state.value === 'worn') {
                state.value = 'unwearing'
                timer = setTimeout(() => {
                    state.value = 'idle'
                }, UNWEAR_DURATION)
            }
        }

        return { egoImg, egoSrc, buttonLabel, isBusy, toggle }
    },
})