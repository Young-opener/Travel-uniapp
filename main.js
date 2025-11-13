import App from './App'
import uviewPlus from '@/uni_modules/uview-plus'
import './api/mock.js'

// #ifndef VUE3
// Vue 2 版本（兼容旧版本）
import Vue from 'vue'
import './uni.promisify.adaptor'
Vue.config.productionTip = false
App.mpType = 'app'
const app = new Vue({
  ...App
})
app.$mount()
// #endif

// #ifdef VUE3
// 使用 createSSRApp 创建应用实例，支持服务端渲染
import { createSSRApp } from 'vue'
export function createApp() {
  const app = createSSRApp(App)
  // 注册 uview-plus 组件库
  app.use(uviewPlus)
  return {
    app
  }
}
// #endif

