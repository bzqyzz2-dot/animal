import { expect, afterEach } from 'vitest'
import { cleanup } from '@testing-library/vue'
import '@testing-library/jest-dom/vitest'

// 清理测试后创建的组件实例
afterEach(() => {
  cleanup()
})

// 全局配置
expect.extend({
  toBeInTheDocument(received) {
    const pass = received && received.isConnected
    if (pass) {
      return {
        pass: true,
        message: () => 'Expected element not to be in the document.'
      }
    } else {
      return {
        pass: false,
        message: () => 'Expected element to be in the document.'
      }
    }
  }
})