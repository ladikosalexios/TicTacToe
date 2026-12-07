import { describe, expect, it } from "vitest";
import { TicTacToe } from "../src";
import type { Board } from "../src";

describe("TicTacToe", () => {
  describe("winning conditions", () => {
    it("detects a row win for X", () => {
      const board: Board = [
        ["X", "X", "X", "X"],
        [null, null, null, null],
        [null, null, null, null],
        [null, null, null, null],
      ];
      const game = new TicTacToe(board);

      expect(game.checkWinner()).toBe("X");
      expect(game.anyMovesLeft()).toBe(true);
      expect(game.isGameOver()).toBe(true);
    });

    it("detects a row win for O", () => {
      const board: Board = [
        [null, null, null, null],
        [null, null, null, null],
        ["O", "O", "O", "O"],
        [null, null, null, null],
      ];
      const game = new TicTacToe(board);

      expect(game.checkWinner()).toBe("O");
      expect(game.anyMovesLeft()).toBe(true);
      expect(game.isGameOver()).toBe(true);
    });

    it("detects a column win", () => {
      const board: Board = [
        [null, "X", null, null],
        [null, "X", null, null],
        [null, "X", null, null],
        [null, "X", null, null],
      ];
      const game = new TicTacToe(board);

      expect(game.checkWinner()).toBe("X");
      expect(game.anyMovesLeft()).toBe(true);
      expect(game.isGameOver()).toBe(true);
    });

    it("detects a main diagonal win from top-left to bottom-right", () => {
      const board: Board = [
        ["X", null, null, null],
        [null, "X", null, null],
        [null, null, "X", null],
        [null, null, null, "X"],
      ];
      const game = new TicTacToe(board);

      expect(game.checkWinner()).toBe("X");
      expect(game.anyMovesLeft()).toBe(true);
      expect(game.isGameOver()).toBe(true);
    });

    it("detects a main diagonal win from top-right to bottom-left", () => {
      const board: Board = [
        [null, null, null, "O"],
        [null, null, "O", null],
        [null, "O", null, null],
        ["O", null, null, null],
      ];
      const game = new TicTacToe(board);

      expect(game.checkWinner()).toBe("O");
      expect(game.anyMovesLeft()).toBe(true);
      expect(game.isGameOver()).toBe(true);
    });

    it("detects a four corners win where nothing else lines up", () => {
      const board: Board = [
        ["X", null, null, "X"],
        [null, null, null, null],
        [null, null, null, null],
        ["X", null, null, "X"],
      ];
      const game = new TicTacToe(board);

      expect(game.checkWinner()).toBe("X");
      expect(game.anyMovesLeft()).toBe(true);
      expect(game.isGameOver()).toBe(true);
    });

    it("detects a 2x2 box win in a corner of the board", () => {
      const board: Board = [
        ["O", "O", null, null],
        ["O", "O", null, null],
        [null, null, null, null],
        [null, null, null, null],
      ];
      const game = new TicTacToe(board);

      expect(game.checkWinner()).toBe("O");
      expect(game.anyMovesLeft()).toBe(true);
      expect(game.isGameOver()).toBe(true);
    });

    it("detects a 2x2 box win in the middle of the board", () => {
      const board: Board = [
        [null, null, null, null],
        [null, "X", "X", null],
        [null, "X", "X", null],
        [null, null, null, null],
      ];
      const game = new TicTacToe(board);

      expect(game.checkWinner()).toBe("X");
      expect(game.anyMovesLeft()).toBe(true);
      expect(game.isGameOver()).toBe(true);
    });
  });

  describe("near-misses", () => {
    it("does not count a row with three of one mark and one null cell as a win", () => {
      const board: Board = [
        ["X", "X", "X", null],
        [null, null, null, null],
        [null, null, null, null],
        [null, null, null, null],
      ];
      const game = new TicTacToe(board);

      expect(game.checkWinner()).toBeNull();
      expect(game.anyMovesLeft()).toBe(true);
      expect(game.isGameOver()).toBe(false);
    });

    it("does not count a 2x2 box with three of one mark and one of the other as a win", () => {
      const board: Board = [
        ["X", "X", null, null],
        ["X", "O", null, null],
        [null, null, null, null],
        [null, null, null, null],
      ];
      const game = new TicTacToe(board);

      expect(game.checkWinner()).toBeNull();
      expect(game.anyMovesLeft()).toBe(true);
      expect(game.isGameOver()).toBe(false);
    });
  });

  describe("game state", () => {
    it("handles an empty board (no winner, moves left, game not over)", () => {
      const board: Board = [
        [null, null, null, null],
        [null, null, null, null],
        [null, null, null, null],
        [null, null, null, null],
      ];
      const game = new TicTacToe(board);

      expect(game.checkWinner()).toBeNull();
      expect(game.anyMovesLeft()).toBe(true);
      expect(game.isGameOver()).toBe(false);
    });

    it("handles a full board with no winner (draw: no winner, no moves left, game over)", () => {
      const board: Board = [
        ["X", "O", "X", "O"],
        ["X", "O", "O", "X"],
        ["O", "X", "X", "O"],
        ["O", "X", "O", "X"],
      ];
      const game = new TicTacToe(board);

      expect(game.checkWinner()).toBeNull();
      expect(game.anyMovesLeft()).toBe(false);
      expect(game.isGameOver()).toBe(true);
    });

    it("handles a full board with a winner (game over because of the win)", () => {
      const board: Board = [
        ["X", "X", "X", "X"],
        ["X", "O", "O", "X"],
        ["O", "X", "X", "O"],
        ["O", "X", "O", "X"],
      ];
      const game = new TicTacToe(board);

      expect(game.checkWinner()).toBe("X");
      expect(game.anyMovesLeft()).toBe(false);
      expect(game.isGameOver()).toBe(true);
    });

    it("handles a board with one null cell and no winner (moves left, game not over)", () => {
      const board: Board = [
        ["X", "O", "X", "O"],
        ["X", "O", "O", "X"],
        ["O", "X", "X", "O"],
        ["O", "X", "O", null],
      ];
      const game = new TicTacToe(board);

      expect(game.checkWinner()).toBeNull();
      expect(game.anyMovesLeft()).toBe(true);
      expect(game.isGameOver()).toBe(false);
    });
  });

  describe("validation and immutability", () => {
    it("throws an Error for an invalid board with the wrong size", () => {
      const tooFewRows: Board = [
        [null, null, null, null],
        [null, null, null, null],
        [null, null, null, null],
      ];
      const wrongRowLength: Board = [
        [null, null, null],
        [null, null, null, null],
        [null, null, null, null],
        [null, null, null, null],
      ];

      expect(() => new TicTacToe(tooFewRows)).toThrow(Error);
      expect(() => new TicTacToe(wrongRowLength)).toThrow(Error);
    });

    it("throws an Error for an invalid cell value", () => {
      const invalidCellBoard = [
        ["X", "Z", null, null],
        [null, null, null, null],
        [null, null, null, null],
        [null, null, null, null],
      ] as unknown as Board;

      expect(() => new TicTacToe(invalidCellBoard)).toThrow(Error);
    });

    it("throws an Error when both X and O have winning sets", () => {
      const bothWinBoard: Board = [
        ["X", "X", "X", "X"],
        ["O", "O", "O", "O"],
        [null, null, null, null],
        [null, null, null, null],
      ];

      expect(() => new TicTacToe(bothWinBoard)).toThrow(Error);
    });

    it("is not affected when the input board is mutated after construction", () => {
      const board: Board = [
        ["X", "O", "X", "O"],
        ["X", "O", "O", "X"],
        ["O", "X", "X", "O"],
        ["O", "X", "O", null],
      ];
      const game = new TicTacToe(board);

      board[0] = ["X", "X", "X", "X"];
      board[3][3] = "X";

      expect(game.checkWinner()).toBeNull();
      expect(game.anyMovesLeft()).toBe(true);
      expect(game.isGameOver()).toBe(false);
    });
  });
});
