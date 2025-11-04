import { createApp } from 'vue'
import { createPinia } from 'pinia'
import { VueQueryPlugin } from '@tanstack/vue-query'
import { i18n } from './config/i18n'
import { router } from './config/router'
import { queryClient } from './config/queryClient'
import { setRouter } from './shared/utils/axios'
import App from './app/app.vue'

// Styles
import './styles/tailwind.css'
import './styles/globals.css'
import './styles/themes.css'

// Set router in axios for redirects
setRouter(router)

const app = createApp(App)

// Pinia
const pinia = createPinia()
app.use(pinia)

// Vue Query
app.use(VueQueryPlugin, { queryClient })

// Vue Router
app.use(router)

// i18n
app.use(i18n)

app.mount('#app')
