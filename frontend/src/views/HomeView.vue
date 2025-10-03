<template>
  <div class="home-container">
    <div class="welcome-content">
      <h1>Bienvenido a la Aplicacion para la Maratón</h1>
    </div>
  </div>
</template>

<script setup>
</script>

<style scoped>
.home-container {
  display: flex;
  justify-content: center;
  align-items: center;
  height: calc(100vh - 56px); /* 56px is the default height of the navbar */
  background-image: url('@/assets/background.jpg');
  background-position: center;
  background-repeat: no-repeat;
  background-size: cover;
  text-align: center;
  color: white;
}

.welcome-content {
  background-color: rgba(0, 0, 0, 0.5);
  padding: 2rem;
  border-radius: 15px;
}

h1 {
  font-size: 3rem;
  font-weight: bold;
}

p {
  font-size: 1.5rem;
}
</style>