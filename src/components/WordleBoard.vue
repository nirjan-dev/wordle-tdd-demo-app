<script setup lang="ts">
import { computed, ref } from "vue";
import GuessInput from "./GuessInput.vue";

const props = defineProps<{ wordOfTheDay: string }>();

const guess = ref("");
const isCorrect = computed(() => {
  return guess.value.toUpperCase() === props.wordOfTheDay.toUpperCase();
});
</script>

<template>
  <main>
    <p
      class="end-of-game-message"
      v-if="guess.length"
      v-text="isCorrect ? 'You Won!' : 'Better luck next time!'"
    ></p>
    <label for="guess">Guess the word</label>
    <GuessInput @update-guess="(newGuess) => (guess = newGuess)" />
  </main>
</template>

<style scoped>
main {
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-top: 3rem;
}

.end-of-game-message {
  font-size: 3rem;
  animation: end-of-game-message-animation 700ms forwards;
  white-space: nowrap;
  text-align: center;
}

@keyframes end-of-game-message-animation {
  0% {
    opacity: 0;
    transform: rotateZ(0);
  }
  100% {
    opacity: 1;
    transform: translateY(2rem);
  }
}
</style>
