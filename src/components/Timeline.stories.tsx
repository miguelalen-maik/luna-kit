import { useEffect, useRef, useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { ArrowClockwise, ArrowCounterClockwise, CornersOut, Scissors, SpeakerHigh, SpeakerSlash, Trash } from '@phosphor-icons/react'
import { ActionBar, ActionBarItem } from './ActionBar'
import { Button } from './Button'
import { Icon } from './Icon'
import { Slider } from './Slider'
import { Timeline, TimelineSeparator } from './Timeline'
import type { TimelineClipData } from './TimelineClip'
import { ToolButton } from './ToolButton'
import { Transport } from './Transport'
import { DEMO_CLIPS } from '../stories/blocks/clips'

const meta = {
  title: 'Componentes/Timeline',
  component: Timeline,
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component:
          'Línea de tiempo de una pista, sin huecos. Clic para seleccionar y llevar el cabezal; arrastrar el clip lo cambia de sitio; los tiradores rosas lo recortan y se pegan al cabezal. Esc cancela el arrastre. Ctrl o Cmd + rueda cambia el zoom.\n\nNo guarda nada: avisa con `onMove`, `onTrim` y `onSeek`, y la app decide. Para reproducir vídeo, pasa en `time` el reloj del reproductor (`getTime` + `subscribe`) en vez de un número: así solo se mueve el cabezal. Figma: `timeline`.',
      },
    },
  },
  args: { clips: DEMO_CLIPS, time: 2.4, playing: false, selected: 'a', pxPerSecond: 60, onSelect: () => {}, onMove: () => {}, onTrim: () => {}, onSeek: () => {} },
  argTypes: { clips: { control: false }, toolbar: { control: false }, time: { control: 'number' } },
  render: function Render(args) {
    const [clips, setClips] = useState(args.clips)
    const [selected, setSelected] = useState(args.selected)
    const [time, setTime] = useState(args.time)
    return (
      <Timeline
        {...args}
        clips={clips}
        selected={selected}
        time={time}
        onSelect={setSelected}
        onSeek={setTime}
        onMove={(id, to) => setClips(now => reorder(now, id, to))}
        onTrim={(id, from, to) => setClips(now => now.map(c => (c.id === id ? { ...c, in: from, out: to } : c)))}
      />
    )
  },
} satisfies Meta<typeof Timeline>
export default meta
type Story = StoryObj<typeof meta>

function reorder(clips: TimelineClipData[], id: string, to: number) {
  const rest = clips.filter(c => c.id !== id)
  rest.splice(to, 0, clips.find(c => c.id === id)!)
  return rest
}

export const Default: Story = {}
export const SinSeleccion: Story = { name: 'Sin selección', args: { selected: null } }
export const Vacia: Story = { name: 'Vacía', args: { clips: [], selected: null, time: 0 } }

/** Como en Luna Clip Lab: controles de reproducción, barra de herramientas y zoom. Aquí no hay vídeo, solo corre el reloj. */
export const Completa: Story = {
  render: function Render() {
    const [clips, setClips] = useState(DEMO_CLIPS)
    const [undo, setUndo] = useState<TimelineClipData[][]>([])
    const [redo, setRedo] = useState<TimelineClipData[][]>([])
    const [selected, setSelected] = useState<string | null>('b')
    const [time, setTime] = useState(3.2)
    const [playing, setPlaying] = useState(false)
    const [zoom, setZoom] = useState(60)
    const [width, setWidth] = useState(800)
    const cuts = useRef(0)
    const total = clips.reduce((t, c) => t + c.out - c.in, 0)
    const min = Math.min(120, (width - 48) / Math.max(total, 1))
    const pps = Math.max(min, Math.min(240, zoom))

    useEffect(() => {
      if (!playing) return
      let last = performance.now()
      const id = setInterval(() => {
        const now = performance.now()
        const d = (now - last) / 1000
        last = now
        setTime(t => Math.min(total, t + d))
      }, 33)
      return () => clearInterval(id)
    }, [playing, total])
    useEffect(() => {
      if (time >= total) setPlaying(false)
    }, [time, total])

    const change = (next: TimelineClipData[]) => {
      setUndo([...undo, clips])
      setRedo([])
      setClips(next)
    }
    const cut = () => {
      let start = 0
      for (const c of clips) {
        const at = c.in + time - start
        if (at > c.in + 0.1 && at < c.out - 0.1) {
          const id = `${c.id}-${++cuts.current}`
          change(clips.flatMap(o => (o === c ? [{ ...c, out: at }, { ...c, id, in: at }] : [o])))
          return setSelected(id)
        }
        start += c.out - c.in
      }
    }
    const clip = clips.find(c => c.id === selected)
    return (
      <div>
        <Transport
          playing={playing}
          time={time}
          duration={total}
          disabled={!clips.length}
          onStart={() => setTime(0)}
          onToggle={() => {
            if (!playing && time >= total) setTime(0)
            setPlaying(!playing)
          }}
        />
        <Timeline
          clips={clips}
          time={time}
          playing={playing}
          selected={selected}
          pxPerSecond={pps}
          onSelect={setSelected}
          onSeek={t => {
            setPlaying(false)
            setTime(t)
          }}
          onMove={(id, to) => clips.findIndex(c => c.id === id) !== to && change(reorder(clips, id, to))}
          onTrim={(id, from, to) => change(clips.map(c => (c.id === id ? { ...c, in: from, out: to } : c)))}
          onZoom={f => setZoom(Math.max(min, Math.min(240, pps * f)))}
          onWidth={setWidth}
          toolbar={
            <>
              <ToolButton icon={ArrowCounterClockwise} text="Deshacer" shortcut="⌘Z" disabled={!undo.length} onClick={() => { setRedo([clips, ...redo]); setClips(undo.at(-1)!); setUndo(undo.slice(0, -1)) }} />
              <ToolButton icon={ArrowClockwise} text="Rehacer" shortcut="⇧⌘Z" disabled={!redo.length} onClick={() => { setUndo([...undo, clips]); setClips(redo[0]); setRedo(redo.slice(1)) }} />
              <TimelineSeparator />
              <Button size="sm" onClick={cut} disabled={!clips.length}>
                <Icon icon={Scissors} />
                Cortar
              </Button>
              <ToolButton icon={SpeakerSlash} text="Silenciar" active={!!clip?.muted} disabled={!clip} onClick={() => change(clips.map(c => (c === clip ? { ...c, muted: !c.muted } : c)))} />
              <ToolButton icon={Trash} text="Borrar" shortcut="Supr" disabled={!clip} onClick={() => { change(clips.filter(c => c !== clip)); setSelected(null) }} />
              <span style={{ flex: 1 }} />
              <ToolButton icon={CornersOut} text="Ver todo" onClick={() => setZoom(0)} />
              <div style={{ width: 120 }}>
                <Slider bare showValue={false} label="Zoom" min={0} max={100} value={(Math.log(pps / min) / Math.log(240 / min)) * 100} onChange={v => setZoom(min * (240 / min) ** (v / 100))} />
              </div>
            </>
          }
        />
      </div>
    )
  },
}

/** Como en Luna Clip Lab en el móvil. Desliza para avanzar, toca para elegir, mantén pulsado un clip para moverlo y pellizca para acercar. */
export const Movil: Story = {
  name: 'Móvil',
  render: function Render() {
    const [clips, setClips] = useState(DEMO_CLIPS)
    const [selected, setSelected] = useState<string | null>('a')
    const [time, setTime] = useState(4.1)
    const [zoom, setZoom] = useState(40)
    const total = clips.reduce((t, c) => t + c.out - c.in, 0)
    const clip = clips.find(c => c.id === selected)
    const cuts = useRef(0)
    const cut = () => {
      let start = 0
      for (const c of clips) {
        const at = c.in + time - start
        if (at > c.in + 0.1 && at < c.out - 0.1) {
          const id = `${c.id}-${++cuts.current}`
          setClips(clips.flatMap(o => (o === c ? [{ ...c, out: at }, { ...c, id, in: at }] : [o])))
          return setSelected(id)
        }
        start += c.out - c.in
      }
    }
    return (
      <div style={{ maxWidth: 360, margin: '0 auto' }}>
        <Transport touch playing={false} time={time} duration={total} onToggle={() => {}} />
        <Timeline
          touch
          clips={clips}
          time={time}
          selected={selected}
          pxPerSecond={zoom}
          onSelect={setSelected}
          onSeek={setTime}
          onMove={(id, to) => setClips(reorder(clips, id, to))}
          onTrim={(id, from, to) => setClips(clips.map(c => (c.id === id ? { ...c, in: from, out: to } : c)))}
          onZoom={f => setZoom(z => Math.max(16, Math.min(240, z * f)))}
        />
        <ActionBar label="Acciones del clip">
          <ActionBarItem icon={Scissors} text="Cortar" onClick={cut} disabled={!clips.length} />
          <ActionBarItem icon={clip?.muted ? SpeakerSlash : SpeakerHigh} text="Sonido" disabled={!clip} onClick={() => setClips(clips.map(c => (c === clip ? { ...c, muted: !c.muted } : c)))} />
          <ActionBarItem icon={Trash} text="Borrar" disabled={!clip} onClick={() => setClips(clips.filter(c => c !== clip))} />
        </ActionBar>
      </div>
    )
  },
}
