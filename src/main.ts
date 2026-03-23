import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'
import { router } from '@/router'
import { CurrencyPlugin } from '@/core/plugins'
import vuetify from './plugins/vuetify'
import './styles/global.scss'

const app = createApp(App)
const pinia = createPinia()

app.use(pinia)
app.use(router)
app.use(CurrencyPlugin, { currency: 'RUB', locale: 'ru-RU' })
app.use(vuetify)

app.mount('#app')
