import '@mdi/font/css/materialdesignicons.css'
import 'vuetify/styles'
import { createVuetify } from 'vuetify'

const STORAGE_KEY = 'theme'

export function savedTheme() {
  const saved = localStorage.getItem(STORAGE_KEY)
  if (saved === 'light' || saved === 'dark') return saved
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

export const saveTheme = (name: string) => localStorage.setItem(STORAGE_KEY, name)

export default createVuetify({
  theme: {
    defaultTheme: savedTheme(),
    themes: {
      light: { colors: { primary: '#0f766e', background: '#f6f8f8', surface: '#ffffff' } },
      dark: { colors: { primary: '#2dd4bf', background: '#0f1417', surface: '#171e22' } }
    }
  }
})
