/**
 * 应用入口：创建 Vue 根实例，挂载「路由 + 状态管理」
 *
 * 原理：
 *   createApp(App) 生成应用对象；use(router) 注册路由；use(pinia) 注册状态；
 *   mount('#app') 把应用挂到 index.html 的 <div id="app"> 上。
 */
import { createApp } from 'vue'
import { createPinia } from 'pinia'
import ElementPlus from 'element-plus'
import 'element-plus/dist/index.css'
import App from './App.vue'
import { router } from './router/index.js'
import './assets/styles/global.css'

const app = createApp(App)
app.use(createPinia())
app.use(router)
app.use(ElementPlus)
app.mount('#app')
