import run from "aocrunner";

const parseInput = (rawInput: string) => rawInput.trim().split(/\r?\n/).map(r => r.split(''))

const part1 = (rawInput: string) => {
  const matrix = parseInput(rawInput);
  const maxDistance = matrix[0].length - 1;
  const set = new Set<string>();

  matrix.forEach((row, y) => row.forEach((cell, x) => {
    if (cell === '#' && y + 1 < matrix.length) {
      for (let distance = 1; distance <= maxDistance; distance++) {
        (matrix[y]?.[x + distance] === '#'
          && matrix[y + distance]?.[x] === '#'
          && matrix[y + distance]?.[x + distance] === '#') ? set.add(`${x},${y}|${x + distance},${y}|${x},${y + distance}|${x + distance},${y + distance}`) : null
      }
    }
  }))

  return set.size;
};

const part2 = (rawInput: string) => {
  const matrix = parseInput(rawInput);
  const maxDistance = matrix[0].length - 1;
  const set = new Set<string>();

  matrix.forEach((row, y) => row.forEach((cell, x) => {
    if (cell === '#' && y + 1 < matrix.length) {
      for (let dx = 1; dx <= maxDistance; dx++) {
        for (let dy = 0; dy <= maxDistance; dy++) {
          (matrix[y + dy]?.[x + dx] === '#'
            && matrix[y + dx]?.[x - dy] === '#'
            && matrix[y + dy + dx]?.[x + dx - dy] === '#') ? set.add(`${x},${y}|${x + dx},${y + dy}|${x - dy},${y + dx}|${x + dx - dy},${y + dy + dx}`) : null
        }
      }
    }
  }))

  return set.size;
};

run({
  part1: {
    tests: [
      {
        input: `#####
#####
#####
#####
#####`,
        expected: 1,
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
        expected: 5,
      },
    ],
    solution: part2,
  },
  trimTestInputs: true,
  onlyTests: false,
});
