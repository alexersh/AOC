import run from "aocrunner";

const parseInput = (rawInput: string) => rawInput.trim().split('\n').map(Number);

const getSortedOccurrences = (rawInput: string) => {
  const input = parseInput(rawInput);
  const occurrences = new Map<number, number>();

  for (const num of input) {
    occurrences.set(num, (occurrences.get(num) ?? 0) + 1);
  }

  return [...occurrences.entries()].sort((a, b) => b[1] - a[1]);
};

const part1 = (rawInput: string) => {
  return getSortedOccurrences(rawInput)
    .slice(0, 3)
    .reduce((product, [num]) => product * num, 1);
};

const part2 = (rawInput: string) => {
  return getSortedOccurrences(rawInput)
    .slice(-3)
    .reduce((product, [num]) => product * num, 1);
};

run({
  part1: {
    tests: [
      // {
      //   input: ``,
      //   expected: "",
      // },
    ],
    solution: part1,
  },
  part2: {
    tests: [
      // {
      //   input: ``,
      //   expected: "",
      // },
    ],
    solution: part2,
  },
  trimTestInputs: true,
  onlyTests: false,
});
