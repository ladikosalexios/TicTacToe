import { describe, expect, it } from "vitest";
import { TicTacToe } from "../src";
import type { Board, Player } from "../src";

const PLAYERS: readonly Player[] = ["X", "O"];

function createEmptyBoard(): Board {
  return [
    [null, null, null, null],
    [null, null, null, null],
    [null, null, null, null],
    [null, null, null, null],
  ];
}

describe("TicTacToe", () => {
  describe("winning conditions", () => {
    describe.each(PLAYERS)("for player %s", (player) => {
      it.each([0, 1, 2, 3])("detects a row win on row %i", (row) => {
        const board = createEmptyBoard();
        board[row] = [player, player, player, player];
        const game = new TicTacToe(board);

        expect(game.checkWinner()).toBe(player);
        expect(game.anyMovesLeft()).toBe(true);
        expect(game.isGameOver()).toBe(true);
      });

      it.each([0, 1, 2, 3])("detects a column win on column %i", (col) => {
        const board = createEmptyBoard();
        for (let r = 0; r < 4; r++) {
          board[r][col] = player;
        }
        const game = new TicTacToe(board);

        expect(game.checkWinner()).toBe(player);
        expect(game.anyMovesLeft()).toBe(true);
        expect(game.isGameOver()).toBe(true);
      });

      it("detects a main diagonal win from top-left to bottom-right", () => {
        const board = createEmptyBoard();
        for (let i = 0; i < 4; i++) {
          board[i][i] = player;
        }
        const game = new TicTacToe(board);

        expect(game.checkWinner()).toBe(player);
        expect(game.anyMovesLeft()).toBe(true);
        expect(game.isGameOver()).toBe(true);
      });

      it("detects a main diagonal win from top-right to bottom-left", () => {
        const board = createEmptyBoard();
        for (let i = 0; i < 4; i++) {
          board[i][3 - i] = player;
        }
        const game = new TicTacToe(board);

        expect(game.checkWinner()).toBe(player);
        expect(game.anyMovesLeft()).toBe(true);
        expect(game.isGameOver()).toBe(true);
      });

      it("detects a four corners win where nothing else lines up", () => {
        const board = createEmptyBoard();
        board[0][0] = player;
        board[0][3] = player;
        board[3][0] = player;
        board[3][3] = player;
        const game = new TicTacToe(board);

        expect(game.checkWinner()).toBe(player);
        expect(game.anyMovesLeft()).toBe(true);
        expect(game.isGameOver()).toBe(true);
      });

      const boxAnchors: readonly [number, number][] = [
        [0, 0],
        [0, 1],
        [0, 2],
        [1, 0],
        [1, 1],
        [1, 2],
        [2, 0],
        [2, 1],
        [2, 2],
      ];

      it.each(boxAnchors)(
        "detects a 2x2 box win anchored at (%i, %i)",
        (r, c) => {
          const board = createEmptyBoard();
          board[r][c] = player;
          board[r][c + 1] = player;
          board[r + 1][c] = player;
          board[r + 1][c + 1] = player;
          const game = new TicTacToe(board);

          expect(game.checkWinner()).toBe(player);
          expect(game.anyMovesLeft()).toBe(true);
          expect(game.isGameOver()).toBe(true);
        },
      );
    });
  });

  describe("near-misses and non-winning patterns", () => {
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

    it("does not count a short off-main diagonal as a win", () => {
      const board: Board = [
        [null, "X", null, null],
        [null, null, "X", null],
        [null, null, null, "X"],
        [null, null, null, null],
      ];
      const game = new TicTacToe(board);

      expect(game.checkWinner()).toBeNull();
      expect(game.anyMovesLeft()).toBe(true);
      expect(game.isGameOver()).toBe(false);
    });

    it("does not count three corners as a win", () => {
      const board: Board = [
        ["O", null, null, "O"],
        [null, null, null, null],
        [null, null, null, null],
        ["O", null, null, null],
      ];
      const game = new TicTacToe(board);

      expect(game.checkWinner()).toBeNull();
      expect(game.anyMovesLeft()).toBe(true);
      expect(game.isGameOver()).toBe(false);
    });

    it("does not count a horizontally wrapped 2x2 box as a win", () => {
      const board: Board = [
        ["X", null, null, "X"],
        ["X", null, null, "X"],
        [null, null, null, null],
        [null, null, null, null],
      ];
      const game = new TicTacToe(board);

      expect(game.checkWinner()).toBeNull();
      expect(game.anyMovesLeft()).toBe(true);
      expect(game.isGameOver()).toBe(false);
    });

    it("does not count a vertically wrapped 2x2 box as a win", () => {
      const board: Board = [
        ["O", "O", null, null],
        [null, null, null, null],
        [null, null, null, null],
        ["O", "O", null, null],
      ];
      const game = new TicTacToe(board);

      expect(game.checkWinner()).toBeNull();
      expect(game.anyMovesLeft()).toBe(true);
      expect(game.isGameOver()).toBe(false);
    });
  });

  describe("game state", () => {
    it("handles an empty board (no winner, moves left, game not over)", () => {
      const board = createEmptyBoard();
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
