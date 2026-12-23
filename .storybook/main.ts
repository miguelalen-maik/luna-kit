import type { StorybookConfig } from '@storybook/react-vite'

const config: StorybookConfig = {
  stories: ['../src/**/*.mdx', '../src/**/*.stories.@(ts|tsx)'],
  addons: ['@storybook/addon-docs', '@storybook/addon-themes'],
  framework: { name: '@storybook/react-vite', options: {} },
  staticDirs: ['./public'],
  core: { disableTelemetry: true },
  // orden del menú lateral
  storySorts: [
    {
      order: ['Empieza aquí', ['Introducción', 'Cómo usarlo', 'Hacer una app Luna', 'Cómo actualizar'], 'Fundamentos', ['Color', 'Temas', 'Tipografía', 'Espaciado', 'Radios', 'Iconografía'], 'Componentes'],
    },
  ],
}
export default config
