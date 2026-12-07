# Win Logic Review: 4x4 TicTacToe

**Date:** 2026-12-06
**Reviewed at commit:** `02e58fe` (Replace smoke test with TicTacToe unit tests)
**Scope:** Read-only review of the win logic in `src/ticTacToe.ts` and the tests in `test/ticTacToe.test.ts`. No repo files were changed during the review.

## Request

Check the win logic against these rules:

- a full row
- a full column
- the full main diagonal
- all four corners
- any 2x2 box

Look for:

- missing 2x2 box positions
- short diagonals that win by mistake
- empty cells that count toward a win
- edge cases with no tests

List the findings by importance, and say plainly if nothing is found.

## Result

**I found no bugs in the win logic.** The open issues are an unclear rule about the second diagonal and gaps in the tests.

- **Missing 2x2 box positions:** none. The loop produces all 9 boxes (`src/ticTacToe.ts:56-65`).
- **Short diagonals:** none count. Every winning set is exactly 4 cells long.
- **Empty cells counted as a win:** no. If the first cell of a set is empty, the check stops there. Every other cell must match that first cell, which is a real X or O (`src/ticTacToe.ts:139-153`).

## How it was checked

- The 18 existing tests all passed.
- I wrote a scratch script outside the repo. It builds its own list of the 20 winning sets straight from the rules above and compares the code against that list:
  - **Each winning set:** it wins when it's the only thing on the board, for both X and O.
  - **All 4-cell groups:** each of the 1,820 possible groups wins only if it's one of the winning sets.
  - **Things that must not win:** none of these win.
    - all 26 short diagonals (2 or 3 cells long)
    - every set of 3 corners
    - 2x2 boxes that wrap around an edge
  - **Random boards:** about 300,000 random mixed boards got the same result as the script's list. Every board where both players had a winning set was rejected.
  - **The test draw board:** it really has no winning line.

## Findings, most important first

1. **Which diagonals count is unclear.** The rules say "the full main diagonal", which is one diagonal. The code also counts the top-right to bottom-left diagonal (`src/ticTacToe.ts:40-45`), and a test expects that diagonal to win.
   - **If only top-left to bottom-right was meant:** this is a real bug, because a player can win on a line that shouldn't count.
   - **If both diagonals count:** the written rules should say so.
2. **Only 2 of the 9 boxes were tested** (top-left and center). Suppose the box loop limit were wrong, say `r < 2, c < 2`. The boxes on the right column and bottom row would disappear, and every test would still pass. A test that loops over all 9 boxes would catch this.
3. **No tests for patterns that must not win.** No test checked short diagonals, three corners, or wrapped boxes.
4. **Rows, columns and players were only partly tested.**
   - Only rows 0 and 2 were tested.
   - Only column 1 was tested.
   - Corners, the column and the center box were each tested for only one player.
5. **Not one of the listed rules: move counts aren't checked.** Board validation rejects a board where both players have won. It doesn't check move counts, so ten X's and no O's is accepted. This doesn't change who wins. It matters only if boards should also be ones a real game could produce.

## Update after the review (2026-12-07)

`test/ticTacToe.test.ts` was changed after the review. The change isn't committed. The suite now has 54 tests, and they all pass.

| Finding | Status |
| --- | --- |
| 1. Which diagonals count | **Still open.** The new tests still expect the top-right to bottom-left diagonal to win. |
| 2. Only 2 of 9 boxes tested | **Addressed.** All 9 boxes are tested, for both players. |
| 3. No tests for patterns that must not win | **Addressed.** There are new tests for a short diagonal, three corners, and wrapped boxes in both directions. |
| 4. Rows, columns and players partly tested | **Addressed.** All 4 rows and all 4 columns are tested, and every winning pattern is tested for both X and O. |
| 5. Move counts not checked | **Still open.** This is outside the listed rules. |
