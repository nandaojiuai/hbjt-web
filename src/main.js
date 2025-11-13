import {createApp} from 'vue'

import Cookies from 'js-cookie'

import ElementPlus from 'element-plus'
import 'element-plus/dist/index.css'
import 'element-plus/theme-chalk/dark/css-vars.css'
import locale from 'element-plus/es/locale/lang/zh-cn'

import App from './App.vue'
import store from './store'
import router from './router'
import '../rem.js'
import {initAMap} from './utils/amap'

const app = createApp(App)
app.config.globalProperties.$initAMap = initAMap


app.use(router)
app.use(store)

// 使用element-plus 并且设置全局的大小
app.use(ElementPlus, {
    locale: locale,
    // 支持 large、default、small
    size: Cookies.get('size') || 'default'
})

app.mount('#app')
