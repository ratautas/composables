<template>
  <button type="button" @click="fetchRoles">Fetch Roles</button>
  <ul>
    <li v-for="entry in menuEntries" :key="entry.id" v-show="entry.isVisible">
      {{ entry.name }}
    </li>
  </ul>
</template>

<script>
import { mapActions } from 'pinia';
import { useUserStore } from './stores/user';
import { getMenuEntries } from './utils/getMenuEntries';

export default {
  name: 'App',
  computed: {
    menuEntries() {
      return getMenuEntries();
    },
  },
  methods: {
    ...mapActions(useUserStore, ['fetchRoles']),
  },
};
</script>