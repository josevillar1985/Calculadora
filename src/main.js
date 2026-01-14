import Vue from 'vue'
import App from './App.vue'
import Vuetify from 'vuetify'
import 'vuetify/dist/vuetify.min.css'

Vue.use(Vuetify)
Vue.config.productionTip = false

const vuetify = new Vuetify({
  theme: {
    dark: false,
    themes: {
      light: {
        primary: '#2563EB',
        secondary: '#7C3AED',
        background: '#F8FAFC',
        surface: '#FFFFFF',
        error: '#EF4444',
      },
      dark: {
        background: '#494949', // azul oscuro elegante (slate-900)
        surface: '#8d8d8d',    // cards / cajas
        primary: '#38BDF8',    // azul suave
        secondary: '#A78BFA',  // violeta moderno
        error: '#EF4444',
      }

    },
  },
})


new Vue({
  vuetify,
  render: h => h(App),
}).$mount('#app')
