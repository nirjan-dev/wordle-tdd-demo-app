<template>
  <input
    @keydown.enter="emits('updateGuess', guessInProgress)"
    v-model="guessInProgress"
    autofocus
    @blur="({target}) => (target as HTMLInputElement).focus()"
    @input="formatInput"
    id="guess"
    type="text"
    maxlength="5"
    ref="input"
  />

  <ul class="word" @click="input?.focus()">
    <li
      v-for="(letter, index) in guessInProgress.padEnd(5, ' ')"
      :key="`${letter}-${index}`"
      :data-letter="letter"
      class="letter"
      v-text="letter"
    />
  </ul>
</template>

<script setup lang="ts">
import { ref, useTemplateRef } from "vue";

const input = useTemplateRef("input");
const emits = defineEmits<{
  (e: "updateGuess", guess: string): void;
}>();

const guessInProgress = ref("");

function formatInput() {
  guessInProgress.value = guessInProgress.value
    .replace(/[^A-Z]/gi, "")
    .slice(0, 5)
    .toUpperCase();
}
</script>

<style scoped>
input {
  position: absolute;
  opacity: 0;
}
input:focus ~ .word .letter {
  border-color: blue;
}
.word {
  list-style: none;
  padding: 0;
  display: flex;
  gap: 0.25rem;
}
.letter {
  background-color: white;
  border: 1px solid hsl(0, 0%, 70%);
  width: 5rem;
  height: 5rem;
  display: flex;
  justify-content: center;
  align-items: center;
  font-size: 2rem;
  font-weight: bolder;
}
li:not([data-letter=" "]) {
  animation: pop 100ms;
}
@keyframes pop {
  0% {
    transform: scale(1);
  }
  50% {
    transform: scale(1.4);
  }
}
</style>
