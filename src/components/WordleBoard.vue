<script setup lang="ts">
import { computed, ref } from "vue";

const props = defineProps<{ wordOfTheDay: string }>();

const guess = ref("");
const guessInProgress = ref("");
const isCorrect = computed(() => {
  return guess.value.toUpperCase() === props.wordOfTheDay.toUpperCase();
});
</script>

<template>
  <p
    v-if="guess.length"
    v-text="isCorrect ? 'You Won!' : 'Better luck next time!'"
  ></p>
  <label for="guess">Guess the word</label>
  <input
    @keydown.enter="guess = guessInProgress"
    v-model="guessInProgress"
    id="guess"
    type="text"
    maxlength="5"
  />
</template>

<style scoped></style>
