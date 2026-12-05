import run from "aocrunner";

const parseInput = (rawInput: string) =>
  rawInput.trim().split(/\r?\n/);

const countSquares = (
  rawInput: string,
  includeRotated: boolean,
) => {
  const matrix = parseInput(rawInput);
  const height = matrix.length;
  const width = matrix[0].length;

  let count = 0;

  matrix.forEach((row, y) => {
    for (let x = 0; x < width; x++) {
      if (row[x] !== '#') continue;

      const maxDx = Math.min(width - x - 1, height - y - 1);

      for (let dx = 1; dx <= maxDx; dx++) {
        const maxDy = includeRotated
          ? Math.min(x, height - y - dx - 1)
          : 0;

        for (let dy = 0; dy <= maxDy; dy++) {
          if (
            matrix[y + dy][x + dx] === '#' &&
            matrix[y + dx][x - dy] === '#' &&
            matrix[y + dx + dy][x + dx - dy] === '#'
          ) {
            count++;
          }
        }
      }
    }
  });

  return count;
};

const part1 = (rawInput: string) =>
  countSquares(rawInput, false);

const part2 = (rawInput: string) =>
  countSquares(rawInput, true);

run({
  part1: {
    tests: [
      {
        input: `#####
#####
#####
#####
#####`,
        expected: 30,
      },
    ],
    solution: part1,
  },
  part2: {
    tests: [
      {
        input: `#######
#######
#######
#######
#######
#######
#######`,
        expected: 196,
      },
    ],
    solution: part2,
  },
  trimTestInputs: true,
  onlyTests: false,
});
