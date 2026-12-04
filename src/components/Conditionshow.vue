<script setup>
import { ref } from 'vue'

// Shuru mein hint chhupa hua hai
const showHint = ref(false)
</script>

<template>
  <div>
    <button @click="showHint = !showHint">
      {{ showHint ? 'Hint Chhupayein' : 'Hint Dikhayein' }}
    </button>

    <!-- Jab showHint false hoga to CSS display: none lagega -->
    <p v-show="showHint" class="hint-box">
      Hint: Router mein dynamic route ke liye ":" use hota hai.
    </p>
  </div>
</template>

<style scoped>
.hint-box {
  margin-top: 10px;
  padding: 10px;
  background: #fef9c3;
  border-radius: 6px;
}
</style>