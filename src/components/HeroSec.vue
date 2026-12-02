<script setup>
import { ref } from 'vue';

// Shuru mein user login nahi hai
const isLoggedIn = ref(false);
</script>

<template>
  <div>
    <!-- Agar isLoggedIn true hai to yeh dikhega -->
    <h2 v-if="isLoggedIn">Welcome back, Ali!</h2>
    
    <!-- Agar false hai to yeh dikhega -->
    <h2 v-else>Please Login First</h2>

    <!-- Button se true/false badal rahe hain -->
    <button @click="isLoggedIn = !isLoggedIn">
      {{ isLoggedIn ? 'Logout' : 'Login' }}
    </button>
  </div>
</template>