import type { Meta, StoryObj } from '@storybook/react-vite'
import { useArgs } from 'storybook/preview-api'
import { PlaybackControls } from './PlaybackControls'

const meta = {
  title: 'Componentes/PlaybackControls',
  component: PlaybackControls,
  args: { playing: false, time: '1,50 s', disabled: false, onToggle: () => {}, onStep: () => {} },
  decorators: [Story => <div style={{ padding: 12, background: 'var(--color-bg-surface)' }}><Story /></div>],
  parameters: { docs: { description: { component: 'Reproducir o pausar y pasar de fotograma en fotograma, con contador opcional. Figma: `playback-controls`.' } } },
  render: function Render(args) {
    const [{ playing }, update] = useArgs()
    return <PlaybackControls {...args} onToggle={() => update({ playing: !playing })} />
  },
} satisfies Meta<typeof PlaybackControls>
export default meta
type Story = StoryObj<typeof meta>

export const Parado: Story = {}
export const Reproduciendo: Story = { args: { playing: true } }
export const SinContador: Story = { name: 'Sin contador', args: { time: undefined } }
export const Desactivado: Story = { args: { disabled: true } }
