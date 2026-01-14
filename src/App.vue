<template>
  <v-app>
    <HomeView />
  </v-app>
</template>

<script>
import HomeView from './views/HomeView.vue'

export default {
  name: 'App',
  components: {
    HomeView,
  },
}
</script>
<style>
  .theme--dark.v-application {
  background-color: #2b2b2b;
}

.theme--light.v-application {
  background-color: #d1d1d1;
}

</style>