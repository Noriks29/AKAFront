
import { defineStore } from 'pinia'
export const useWorkspaceStore = defineStore('wpStore', {
  state: () => ({wpid: null, sat: [], targets: [], selectComponent: null, mapShow: true}),
  getters: {
  },
  actions: {
    clear(){
      this.wpid = null
      this.sat = []
      this.targets = []
      this.selectComponent = null
      this.mapShow = true
    }
  },
})

