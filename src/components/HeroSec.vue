<script setup></script>
<template>
    <div class="main">
    <div class ="left">
    <h1>This is the hero section of the website </h1>
    </div>
    <div class ="right">
    <h2>Welcome to our website</h2>
    <p>Please add your site hero image here</p>
    </div>
    </div>  
  </template>
  <style scoped>
  .main {
    display: flex;
    justify-content: space-between;
    align-items: center;
  }
  .main .left {
    flex: 1;
   font-size: 24px;
    font-weight: bold;
  }
  </style>