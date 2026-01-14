<template>
  <h1
    :class="[
      'animate__animated',
      haEntrado ? 'animate__bounce ' : 'animate__fadeIn animate__slow'
    ]"
  >
    Hola mundo
  </h1>
</template>

<script>
export default {
  name: "HolaMundo",
  data() {
    return {
      haEntrado: false
    }
  },
  mounted() {
    setTimeout(() => {
      this.haEntrado = true
    }, 2000) // dura el fadeInUp
  }
}
</script>

<style scoped>
h1 {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100vh;
  font-size: 7rem;
  color: #42b983;
}

/* 👇 CLAVE DE TODO */
.bounce-dos-veces {
  animation-iteration-count: 2;
}
</style>
