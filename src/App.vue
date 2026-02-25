<script setup>
import { RouterView } from 'vue-router';
import MyHeader from './layout/MyHeader.vue';
import MyFooter from './layout/MyFooter.vue';

</script>

<template>
  <MyHeader></MyHeader>

  <RouterView></RouterView>

  <MyFooter></MyFooter>
</template>

<style scoped></style>
