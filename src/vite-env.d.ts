/// <reference types="vite/client" />

declare module '*.md'

declare module 'virtual:svg-icons-register'

declare module 'dayjs/locale/en' {
  const locale: ILocale
  export default locale
}
