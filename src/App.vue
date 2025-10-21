<template>
  {{ isTeacher }}
  <button type="button" @click="fetchRoles">Fetch Roles</button>
</template>

<script>
import { mapState, mapActions } from 'pinia';
import { useUserStore } from './stores/user';

export default {
  name: 'App',
  computed: {
    ...mapState(useUserStore, [
      'user',
      'isTeacher',
    ]),
  },
  methods: {
    ...mapActions(useUserStore, ['fetchRoles']),
  },
};
</script>