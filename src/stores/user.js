import { defineStore } from 'pinia'

const wait = (ms) => new Promise(res => setTimeout(res, ms));

export const useUserStore = defineStore('user', {
  state: () => ({
    user: {
      roles: [
        'IS_LEARNER',
      ],
    }
  }),

  getters: {
    getIsAnyGranted: (roles) => (state) => {
      return roles.some(role => state.user.roles.includes(role))
    },
    isTeacher: (state) => state.user.roles.includes('IS_TEACHER'),
  },

  actions: {
    async fetchRoles() {
      // Simulate an API call
      await wait(1000);
      // For example purposes, we just set some roles
      this.user.roles = ['IS_TEACHER'];
    }
  }
})
