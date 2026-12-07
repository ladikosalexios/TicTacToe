export type Player = "X" | "O";
export type Cell = Player | null;
export type Board = Cell[][];

type Coordinate = readonly [row: number, col: number];
type WinningSet = readonly [Coordinate, Coordinate, Coordinate, Coordinate];

const BOARD_SIZE = 4;

function generateWinningSets(): readonly WinningSet[] {
  const sets: WinningSet[] = [];

  // 4 rows
  for (let r = 0; r < BOARD_SIZE; r++) {
    sets.push([
      [r, 0],
      [r, 1],
      [r, 2],
      [r, 3],
    ]);
  }

  // 4 columns
  for (let c = 0; c < BOARD_SIZE; c++) {
    sets.push([
      [0, c],
      [1, c],
      [2, c],
      [3, c],
    ]);
  }

  // 2 main diagonals
  sets.push([
    [0, 0],
    [1, 1],
    [2, 2],
    [3, 3],
  ]);
  sets.push([
    [0, 3],
    [1, 2],
    [2, 1],
    [3, 0],
  ]);

  // 4 corners
  sets.push([
    [0, 0],
    [0, 3],
    [3, 0],
    [3, 3],
  ]);

  // All 9 possible 2x2 boxes
  for (let r = 0; r < BOARD_SIZE - 1; r++) {
    for (let c = 0; c < BOARD_SIZE - 1; c++) {
      sets.push([
        [r, c],
        [r, c + 1],
        [r + 1, c],
        [r + 1, c + 1],
      ]);
    }
  }

  return sets;
}

const WINNING_SETS: readonly WinningSet[] = generateWinningSets();

function isValidCell(value: unknown): value is Cell {
  return value === "X" || value === "O" || value === null;
}

export class TicTacToe {
  private readonly board: Board;

  constructor(board: Board) {
    if (!Array.isArray(board) || board.length !== BOARD_SIZE) {
      throw new Error(`Invalid board: expected ${BOARD_SIZE} rows`);
    }

    const copiedBoard: Board = [];
    for (let r = 0; r < BOARD_SIZE; r++) {
      const row = board[r];
      if (!Array.isArray(row) || row.length !== BOARD_SIZE) {
        throw new Error(
          `Invalid board: row ${r} must have ${BOARD_SIZE} cells`,
        );
      }

      const copiedRow: Cell[] = [];
      for (let c = 0; c < BOARD_SIZE; c++) {
        const cell: unknown = row[c];
        if (!isValidCell(cell)) {
          throw new Error(
            `Invalid cell value at (${r}, ${c}): expected 'X', 'O', or null`,
          );
        }
        copiedRow.push(cell);
      }
      copiedBoard.push(copiedRow);
    }

    this.board = copiedBoard;

    const winners = this.findWinners();
    if (winners.has("X") && winners.has("O")) {
      throw new Error("Invalid board: both players have winning sets");
    }
  }

  checkWinner(): Player | null {
    for (const set of WINNING_SETS) {
      const winner = this.getSetWinner(set);
      if (winner !== null) {
        return winner;
      }
    }
    return null;
  }

  anyMovesLeft(): boolean {
    for (let r = 0; r < BOARD_SIZE; r++) {
      for (let c = 0; c < BOARD_SIZE; c++) {
        if (this.board[r][c] === null) {
          return true;
        }
      }
    }
    return false;
  }

  isGameOver(): boolean {
    return this.checkWinner() !== null || !this.anyMovesLeft();
  }

  private getSetWinner(set: WinningSet): Player | null {
    const [[r0, c0], ...rest] = set;
    const first = this.board[r0][c0];
    if (first === null) {
      return null;
    }

    for (const [r, c] of rest) {
      if (this.board[r][c] !== first) {
        return null;
      }
    }

    return first;
  }

  private findWinners(): Set<Player> {
    const winners = new Set<Player>();
    for (const set of WINNING_SETS) {
      const winner = this.getSetWinner(set);
      if (winner !== null) {
        winners.add(winner);
      }
    }
    return winners;
  }
}
