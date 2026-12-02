<script setup>
import { ref } from 'vue'

// 1. Shuru mein bulb band (false) hai
const isOn = ref(false)
</script>

<template>
  <!-- 2. Agar isOn true hoga, to 'roshni' class khud lag jayegi -->
  <div class="bulb" v-bind:class="{ light: isOn }">
    Bulb
  </div>

  <!-- 3. Button dabane par false ko true aur true ko false karein -->
  <button @click="isOn = !isOn">
    Switch On / Off
  </button>
</template>

<style>
/* Normal halat (jab bulb band hai) */
.bulb {
  width: 100px;
  padding: 20px;
  background-color: grey;
  color: white;
}

/* Yeh class sirf tab lagegi jab isOn = true hoga */
.light {
  background-color: yellow;
  color: black;
  display: flex;
  justify-content: center;
  align-items: center;
  width: 900px;
}
</style>