<template>
    <h1 class="text-center">{{ text }}</h1>
    <!-- text-center là bootstrap -->
</template>

<script setup>
    const props = defineProps(['text'])
</script>