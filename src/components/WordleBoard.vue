<script setup lang="ts">
import { ref } from "vue";

defineProps<{ wordOfTheDay: string }>();
</script>

<template>
  <p>You won!</p>
  <input type="text" />
</template>

<style scoped></style>
