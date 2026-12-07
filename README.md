# 4×4 Tic-Tac-Toe / Connect Four Solver

A TypeScript library that evaluates a 4×4 game board to determine whether a player has won, whether moves remain, and whether the game is over.

## Setup & Commands

```bash
npm install
npm test          # Run the Vitest suite (54 tests)
npm run typecheck # Run strict TypeScript type checking
```

## API & Board Representation

Pass a 4×4 2D array (`Board`) into the `TicTacToe` constructor, where each cell is `'X'`, `'O'`, or `null` (empty):

```ts
import { TicTacToe, type Board } from "./src/index";

const board: Board = [
  ["X", null, null, "X"],
  [null, "O", null, null],
  [null, null, "O", null],
  ["X", null, null, "X"],
];

const game = new TicTacToe(board);
game.checkWinner();  // "X" | "O" | null (null if no player has won)
game.anyMovesLeft(); // boolean (true if there are empty spaces on the board)
game.isGameOver();   // boolean (true if a player won or no moves remain)
```

## Design & Assumptions

- **20 winning sets:** All 20 winning patterns, 4 rows, 4 columns, 2 main diagonals, all 4 corners, and all 9 possible 2×2 boxes—are generated once as coordinates and evaluated uniformly. Cells with null value never count toward a win.
- **Both main diagonals:** Both 4-cell diagonals (`(0,0)–(3,3)` and `(0,3)–(3,0)`) count as wins; shorter diagonals do not.
- **Board validation:** The constructor throws an `Error` if the board is not 4×4, contains any value other than `'X'`, `'O'`, or `null`, or has winning sets for both players at the same time.
- **No turn-parity enforcement:** The solver evaluates arbitrary board states against the win rules and does not enforce alternating move counts.
- **Immutability:** The constructor creates a deep copy of the input grid so mutating the original array afterward cannot change the results returned by its methods.

## AI Usage

I used AI tools during development and code review, I reviewed every diff produced during development very carefully and prompted it when necessary to refine implementation and add tests.

- `transcripts/neon-session.md` — Implementation, test generation, and review-response.
- `transcripts/review-claude.md` — Claude review
