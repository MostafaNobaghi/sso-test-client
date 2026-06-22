<template>
  <div class="home">
    <h1>Home</h1>
    <p>Welcome</p>

  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'

const router = useRouter()

const logout = () => {
  localStorage.removeItem('access_token')
  localStorage.removeItem('refresh_token')
  router.push('/')
}
</script>