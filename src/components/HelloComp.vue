<script setup>
import { reactive } from 'vue'

const userForm = reactive({
  name: 'Ali',
  email: 'ali@example.com',
  skills: ['HTML', 'CSS']
})

function addSkill() {
  // Direct access — .value ki zaroorat nahi
  userForm.skills.push('Vue 3')
}
</script>

<template>
  <input v-model="userForm.name" />
  <p>{{ userForm.name }} — Skills: {{ userForm.skills.join(', ') }}</p>
  <button @click="addSkill">Add Vue 3</button>
</template>