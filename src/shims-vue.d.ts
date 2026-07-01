declare module '*.vue' {
  import type { DefineComponent } from 'vue'
  const component: DefineComponent<{}, {}, any>
  export default component
}

declare module 'markdown-it' {
  import MarkdownIt from 'markdown-it'
  export default MarkdownIt
}

declare module 'highlight.js' {
  export function highlight(str: string, options: { language: string }): { value: string }
  export function getLanguage(language: string): any
  export default {
    highlight,
    getLanguage
  }
}
