import { ref } from 'vue'
import musicList from '../data/music.json'

type Music = {
    title: string
    artist: string
    src: string
}

export function useHeader() {
    const isPlaying = ref(false)
    const currentTrack = ref(0)
    const audio = ref<HTMLAudioElement | null>(null)

    const progress = ref(0)

    let loadedTrack = -1

    const updateProgress = () => {
        const element = audio.value

        progress.value =
            element && element.duration
                ? (element.currentTime / element.duration) * 100
                : 0
    }

    const playMusic = async () => {
        const element = audio.value
        if (!element) return

        const track: Music | undefined = musicList[currentTrack.value]
        if (!track) return

        if (loadedTrack !== currentTrack.value) {
            element.src = track.src
            loadedTrack = currentTrack.value
            progress.value = 0
        }

        try {
            await element.play()
            isPlaying.value = true
        } catch (error) {
            if (error instanceof DOMException && error.name === 'AbortError') return

            console.error('Não foi possível reproduzir a música:', error)
            isPlaying.value = false
        }
    }

    const pauseMusic = () => {
        if (!audio.value) return

        audio.value.pause()
        isPlaying.value = false
    }

    const toggleMusic = () => {
        if (isPlaying.value) {
            pauseMusic()
        } else {
            playMusic()
        }
    }

    const changeTrack = (step: number) => {
        const total = musicList.length
        currentTrack.value = (currentTrack.value + step + total) % total
        playMusic()
    }

    const nextTrack = () => changeTrack(1)
    const previousTrack = () => changeTrack(-1)

    return {
        musicList,
        currentTrack,
        isPlaying,
        audio,
        progress,
        toggleMusic,
        nextTrack,
        previousTrack,
        updateProgress
    }
}