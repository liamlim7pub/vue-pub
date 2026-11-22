import { ref } from 'vue'
import { defineStore } from 'pinia'

export const useCounterStore = defineStore('counter', () => {
  const clicks = ref(0)

  function increment() {
    clicks.value++
  }

  return { clicks, increment }
})
