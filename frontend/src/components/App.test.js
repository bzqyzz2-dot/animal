import { mount } from '@vue/test-utils'
import App from './App.vue'
import { createPinia } from 'pinia'

describe('App', () => {
  let pinia

  beforeEach(() => {
    pinia = createPinia()
  })

  it('renders the app', () => {
    const wrapper = mount(App, {
      global: {
        plugins: [pinia]
      }
    })

    expect(wrapper.find('.sa-app').exists()).toBe(true)
    expect(wrapper.find('.sa-topnav').exists()).toBe(true)
  })

  it('displays the brand name', () => {
    const wrapper = mount(App, {
      global: {
        plugins: [pinia]
      }
    })

    expect(wrapper.find('.sa-brand__text').text()).toBe('StrayAnimals')
  })

  it('has navigation links', () => {
    const wrapper = mount(App, {
      global: {
        plugins: [pinia]
      }
    })

    const links = wrapper.findAll('.sa-nav-links a')
    expect(links.length).toBeGreaterThan(0)
  })
})