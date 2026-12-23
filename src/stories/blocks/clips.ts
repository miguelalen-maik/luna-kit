import type { TimelineClipData } from '../../components/TimelineClip'

/** Miniaturas de muestra dibujadas aquí mismo: un sol que cruza el cuadro. */
const film = (sky: string, ground: string, sun: string) =>
  Array.from({ length: 12 }, (_, i) => {
    const x = 8 + i * 13
    const y = 58 - Math.sin((i / 11) * Math.PI) * 34
    return `data:image/svg+xml,${encodeURIComponent(
      `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 90"><rect width="160" height="90" fill="${sky}"/><circle cx="${x}" cy="${y}" r="13" fill="${sun}"/><path d="M0 66 Q40 52 80 66 T160 66 V90 H0Z" fill="${ground}"/></svg>`,
    )}`
  })

export const DEMO_CLIPS: TimelineClipData[] = [
  { id: 'a', name: 'amanecer.mov', in: 0, out: 5, duration: 8, thumbs: film('#2f5d8a', '#1d3a4f', '#f2b36b') },
  { id: 'b', name: 'mediodia.mp4', in: 1.5, out: 5, duration: 9, muted: true, thumbs: film('#8fc1d4', '#4f7d5a', '#fff3c4') },
  { id: 'c', name: 'tarde.mp4', in: 0, out: 6, duration: 6, thumbs: film('#c4536d', '#4a2440', '#f7d3db') },
]
