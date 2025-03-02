import { beforeEach, describe, expect, test } from "vitest";
import WordleBoard from "./WordleBoard.vue";
import { fireEvent, render, screen } from "@testing-library/vue";

const winText = "You Won!";
const defeatText = "Better luck next time!";

beforeEach(async () => {
  await render(WordleBoard, {
    props: {
      wordOfTheDay: "TESTS",
    },
  });
});

async function typeAndSubmitGuess(guess: string) {
  const inputField = screen.getByLabelText("Guess the word");
  await fireEvent.update(inputField, guess);
  await fireEvent.keyDown(inputField, { key: "Enter" });
}

describe("WordleBoard", () => {
  test("shows the victory message when the users makes a guess that matches the word of the day", async () => {
    await typeAndSubmitGuess("TESTS");
    screen.getByText(winText);
  });

  test("shows a defeat message when the user makes an incorrect guess", async () => {
    await typeAndSubmitGuess("WRONG GUESS");
    screen.getByText(defeatText);
  });

  test("does not show a game over message if the user has not made a guess yet", async () => {
    expect(screen.queryByText(winText)).toBeNull();
    expect(screen.queryByText(defeatText)).toBeNull();
  });

  test("guesses should be case insensitive", async () => {
    await typeAndSubmitGuess("tests");
    screen.getByText(winText);
  });

  test("update user input to only have 5 letter uppercase values", async () => {
    await typeAndSubmitGuess("testing some input");
    const inputField: HTMLInputElement =
      screen.getByLabelText(/Guess the word/i);

    expect(inputField.value).toBe("TESTI");
  });

  test("update user input to disregard non letter input", async () => {
    await typeAndSubmitGuess("3245-*'?/}~`%!*&^#+_TESTS");
    const inputField: HTMLInputElement =
      screen.getByLabelText(/Guess the word/i);

    expect(inputField.value).toBe("TESTS");
  });
});
