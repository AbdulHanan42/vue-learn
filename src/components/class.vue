<script setup>
import { ref } from 'vue'

// 1. Ab true/false ki jagah seedha class ka naam store karein
const signalColor = ref('red')

// 2. Ek extra boolean condition
const isUrgent = ref(false)
</script>

<template>
  <!-- Variable (signalColor) aur Condition ({ urgent: isUrgent }) dono ek saath -->
  <div class="box" :class="[signalColor, { urgent: isUrgent }]">
    Signal: {{ signalColor }}
  </div>

  <!-- Buttons se signalColor ki value badlein -->
  <button @click="signalColor = 'red'">Red</button>
  <button @click="signalColor = 'yellow'">Yellow</button>
  <button @click="signalColor = 'green'">Green</button>

  <!-- Urgent border toggle karein -->
  <button @click="isUrgent = !isUrgent">Urgent Border</button>
</template>

<style>
.box {
  width: 150px;
  padding: 20px;
  color: white;
  margin-bottom: 10px;
}

/* Variable ki values ke mutabiq classes */
.red { background-color: red; }
.yellow { background-color: orange; }
.green { background-color: green; }

/* Condition true hone par lagne wali class */
.urgent {
  border: 5px solid black;
}
</style>