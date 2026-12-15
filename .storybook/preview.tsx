import type { Preview } from '@storybook/react-vite'
import { withThemeByDataAttribute } from '@storybook/addon-themes'
import '@fontsource/plus-jakarta-sans/400.css'
import '@fontsource/plus-jakarta-sans/500.css'
import '../src/styles/tokens.css'
import '../src/styles/components.css'
import './docs.css'
import theme from './theme'

const preview: Preview = {
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
    docs: { theme, toc: { headingSelector: 'h2, h3' } },
    controls: { expanded: true },
    backgrounds: { disable: true },
  },
  decorators: [
    withThemeByDataAttribute({ themes: { Oscuro: 'dark', Claro: 'light' }, defaultTheme: 'Oscuro', attributeName: 'data-theme' }),
  ],
}
export default preview
