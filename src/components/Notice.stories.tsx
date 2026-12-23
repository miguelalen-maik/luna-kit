import type { Meta, StoryObj } from '@storybook/react-vite'
import { Button } from './Button'
import { Notice } from './Notice'

const meta = { title: 'Componentes/Notice', component: Notice, tags: ['autodocs'], args: { children: 'Fila 4, Cafés: hay un texto donde va un número. No se dibuja hasta que lo corrijas.' } } satisfies Meta<typeof Notice>
export default meta
type Story = StoryObj<typeof meta>

export const Basico: Story = {}
export const ConAccion: Story = { args: { children: 'El waffle admite 6 categorías y tienes 7.', action: <Button size="sm">Pasar a barras</Button> } }
