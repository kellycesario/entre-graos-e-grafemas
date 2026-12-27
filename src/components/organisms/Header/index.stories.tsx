import { Header } from './index'
import { Sprites } from '@/ions/Sprites'
import { navigation } from '@/data/translations/layout'
import { StoryFn } from '@storybook/react'

export default {
  title: 'Organisms/Header',
  component: Header,
  parameters: {
    layout: 'fullscreen',
  },
  args: {
    locale: 'pt-BR',
    navigationItems: navigation['pt-BR'],
  },
  decorators: [
    (Story: StoryFn) => {
      return (
        <div>
          <Sprites />
          <Story />
        </div>
      )
    },
  ],
}

export const Default = {}
