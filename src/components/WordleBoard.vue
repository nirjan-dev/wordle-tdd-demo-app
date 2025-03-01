<script setup lang="ts">
import { ref } from "vue";

defineProps<{ wordOfTheDay: string }>();
</script>

<template>
  <p>You Won!</p>
  <label for="guess">Guess the word</label>
  <input id="guess" type="text" />
</template>

<style scoped></style>
