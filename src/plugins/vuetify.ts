import 'vuetify/styles'
import '@mdi/font/css/materialdesignicons.css'
import { createVuetify } from 'vuetify'
import * as components from 'vuetify/components'
import * as directives from 'vuetify/directives'
import { ru } from 'vuetify/locale'

export default createVuetify({
  components,
  directives,
  locale: {
    locale: 'ru',
    fallback: 'en',
    messages: { ru },
  },
  theme: {
    defaultTheme: 'light',
    themes: {
      light: {
        colors: {
          primary: '#0d9488',
          secondary: '#64748b',
          surface: '#f8fafc',
          background: '#ffffff',
        },
      },
      dark: {
        colors: {
          primary: '#14b8a6',
          secondary: '#94a3b8',
          surface: '#1e293b',
          background: '#0f172a',
        },
      },
    },
  },
  defaults: {
    VBtn: { rounded: 'lg' },
    VCard: { rounded: 'lg', elevation: 2 },
    VTextField: { variant: 'outlined', density: 'comfortable' },
  },
})
