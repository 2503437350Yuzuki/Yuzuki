import { defineConfig } from 'vitepress'

export default defineConfig({
  title: 'Yuzuki Docs',
  description: '我的个人知识库',

  themeConfig: {
    search: {
      provider: 'local'
    },

    nav: [
      { text: '首页', link: '/' },
      { text: 'Notes', link: '/notes/javascript' },
      { text: 'Projects', link: '/projects/ai-tools' }
    ],

    sidebar: {
      '/notes/': [
        {
          text: '学习笔记',
          items: [
            { text: 'JavaScript', link: '/notes/javascript' },
            { text: 'CSS', link: '/notes/css' },
            { text: 'React', link: '/notes/react' }
          ]
        }
      ],
      '/projects/': [
        {
          text: '项目',
          items: [
            { text: 'AI Tools', link: '/projects/ai-tools' }
          ]
        }
      ]
    }
  }
})