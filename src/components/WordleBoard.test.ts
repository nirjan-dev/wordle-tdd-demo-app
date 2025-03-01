import { describe, test } from "vitest";
import WordleBoard from "./WordleBoard.vue";
import { fireEvent, render, screen } from "@testing-library/vue";

describe("WordleBoard", () => {
  test("shows the victory message when the users makes a guess that matches the word of the day", async () => {
    render(WordleBoard, {
      props: {
        wordOfTheDay: "TESTS",
      },
    });

    const inputField = screen.getByLabelText("Guess the word");
    fireEvent.update(inputField, "TESTS");

    screen.getByText("You Won!");
  });
});
