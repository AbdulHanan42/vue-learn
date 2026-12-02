<script setup>
import { ref } from 'vue';

// Student v-model se number likhega
const marks = ref(85);
</script>

<template>
  <div>
    <label>Apne Marks Likhein: </label>
    <input type="number" v-model="marks" />

    <!-- Conditions check ho rahi hain -->
    <p v-if="marks >= 80" style="color: green;">Grade A+ (Zabardast!)</p>
    <p v-else-if="marks >= 60" style="color: blue;">Grade B (Achha hai)</p>
    <p v-else-if="marks >= 40" style="color: orange;">Grade C (Pass)</p>
    <p v-else style="color: red;">Fail (Dubara koshish karein)</p>
  </div>
</template>