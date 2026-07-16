<template>
  <div class="not-found">
    <h1>404</h1>
    <p>Страница не найдена</p>
    <Button label="Вернуться на главную" @click="goHome" />
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'

const router = useRouter()
const goHome = () => router.push('/')
</script>

<style scoped>
.not-found {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 20px;
}

.not-found h1 {
  font-size: 72px;
  color: #667eea;
}

.not-found p {
  font-size: 24px;
  color: #666;
}
</style>