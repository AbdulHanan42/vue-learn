<script setup>
import { ref } from 'vue';

// User kitne km ka safar ya delivery chahta hai
const distanceKm = ref(3);

// User ka account type ('standard' ya 'vip')
const userTier = ref('standard');

// Helper function jo current state ke mutabiq dynamic class return karta hai
const getMessageClass = () => {
  if (distanceKm.value <= 0) return 'warn';
  if (userTier.value === 'vip' && distanceKm.value <= 10) return 'vip';
  if (distanceKm.value <= 5) return 'bike';
  return 'car';
};
</script>

<template>
  <div class="box">
    <h3>Ride Option Finder</h3>

    <!-- Step 1: Distance input -->
    <label>Distance (km): </label>
    <input type="number" v-model="distanceKm" min="0" />

    <!-- Step 2: Account tier selector -->
    <label>User Type: </label>
    <select v-model="userTier">
      <option value="standard">Standard</option>
      <option value="vip">VIP Member</option>
    </select>

    <!-- Step 3: Conditional rendering + dynamic :class -->
    <p
      v-if="distanceKm <= 0"
      class="msg"
      :class="getMessageClass()"
    >
      Meharbani karke 0 se bada distance likhein.
    </p>

    <p
      v-else-if="userTier === 'vip' && distanceKm <= 10"
      class="msg"
      :class="getMessageClass()"
    >
      VIP Priority Car available (10 km tak fast pickup).
    </p>

    <p
      v-else-if="distanceKm <= 5"
      class="msg"
      :class="getMessageClass()"
    >
      Bike Ride best hai — kam kiraya aur jaldi pahunchegi.
    </p>

    <p
      v-else
      class="msg"
      :class="getMessageClass()"
    >
      Car Ride best hai — lambay safar ke liye aaramdeh.
    </p>
  </div>
</template>

<style scoped>
.box {
  max-width: 420px;
  padding: 16px;
  border: 1px solid #ddd;
  border-radius: 8px;
}

label {
  display: block;
  margin-top: 10px;
  font-weight: bold;
}

input, select {
  width: 100%;
  padding: 6px;
  margin-top: 4px;
}

.msg {
  margin-top: 14px;
  padding: 10px;
  border-radius: 6px;
  font-weight: bold;
}

.warn { background: #fef3c7; color: #92400e; }
.vip  { background: #ede9fe; color: #5b21b6; }
.bike { background: #dcfce7; color: #166534; }
.car  { background: #dbeafe; color: #1e40af; }
</style>