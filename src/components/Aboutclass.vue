<script setup>
import {ref} from 'vue'
const num = ref(0);
const isShow = ref(false)
function increment() {
    num.value++
}
function toggleShow() {
    isShow.value = !isShow.value
}
</script>
<template>
   <button @click="increment">Increament</button>
   <h1>{{ num }}</h1>
   <button @click="toggleShow">Toggle Show</button>
   <p>{{ isShow }}</p>
   
</template>
<style></style>