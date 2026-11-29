import { ref } from 'vue'
import data from '../data/projects.json'

export type ProjectStatus = 'in-progress' | 'done' | 'demo'

export const statusLabels: Record<ProjectStatus, string> = {
  'in-progress': 'In progress',
  done: 'Done',
  demo: 'Available demo',
}

export interface Project {
  id: number
  title: string
  description: string
  image: string
  tags: string[]
  link?: string
  status: ProjectStatus
}

const images = import.meta.glob('../assets/images/projetos/*', {
  eager: true,
  query: '?url',
  import: 'default',
}) as Record<string, string>

export const projects: Project[] = (data as Project[]).map((p) => ({
  ...p,
  image: images[`../assets/images/projetos/${p.image}`] ?? '',
}))

export type SlidePosition = 'active' | 'prev' | 'next' | 'hidden'

export function useCarousel(count: number) {
  const index = ref(0)

  const next = () => {
    if (count > 1) index.value = (index.value + 1) % count
  }

  const prev = () => {
    if (count > 1) index.value = (index.value - 1 + count) % count
  }

  const goTo = (i: number) => {
    if (i >= 0 && i < count) index.value = i
  }

  const positionOf = (i: number): SlidePosition => {
    const d = (i - index.value + count) % count
    if (d === 0) return 'active'
    if (d === 1) return 'next'
    if (d === count - 1) return 'prev'
    return 'hidden'
  }

  // teclado
  const onKeydown = (e: KeyboardEvent) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault()
      next()
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault()
      prev()
    }
  }

  // swipe (touch e mouse)
  let startX = 0
  let swiped = false

  const onPointerDown = (e: PointerEvent) => {
    startX = e.clientX
    swiped = false
  }

  const onPointerUp = (e: PointerEvent) => {
    const dx = e.clientX - startX
    if (Math.abs(dx) < 50) return
    swiped = true
    if (dx < 0) next()
    else prev()
  }

  // clique em slide: vizinhos navegam, o ativo abre o link (a menos que tenha sido um swipe)
  const onSlideClick = (e: MouseEvent, pos: SlidePosition) => {
    if (swiped) {
      e.preventDefault()
      swiped = false
      return
    }
    if (pos === 'prev') {
      e.preventDefault()
      prev()
    } else if (pos === 'next') {
      e.preventDefault()
      next()
    } else if (pos === 'hidden') {
      e.preventDefault()
    }
  }

  return { index, next, prev, goTo, positionOf, onKeydown, onPointerDown, onPointerUp, onSlideClick }
}