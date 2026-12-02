import run from "aocrunner";

const parseInput = (rawInput: string) => rawInput.split('') as Waypoint[];

// roygbvroygbvroygbvroygbvroygbvroygbvroygbvroygbv
const WAYPOINTS = ['r', 'o', 'y', 'g', 'b', 'v'] as const;

type Waypoint = (typeof WAYPOINTS)[number];

const getDistance = (from: Waypoint, to: Waypoint): number => {
  const start = WAYPOINTS.indexOf(from);
  const end = WAYPOINTS.indexOf(to);
  const length = WAYPOINTS.length;

  return (end - start + length) % length || length;
};

const part1 = (rawInput: string) => {
  const input = parseInput(rawInput);
  let currentPosition: Waypoint = 'r';
  let traveledDistance = 0;

  for (const waypoint of input) {
    traveledDistance += getDistance(currentPosition, waypoint);
    currentPosition = waypoint;
  }

  return traveledDistance;
};

const WAYPOINT_ORDER = ['r', 'v', 'b', 'g', 'y', 'o'];

// vrvbvg to rvvvbg
const maximizeDistance = (input: Waypoint[]) => {
  return WAYPOINT_ORDER.flatMap(
    waypoint => input.filter(value => value === waypoint)
  );
};

const part2 = (rawInput: string) => {
  const input = parseInput(rawInput);
  const rearranged = maximizeDistance(input)
  let currentPosition: Waypoint = 'r';
  let traveledDistance = 0;

  for (const waypoint of rearranged) {
    traveledDistance += getDistance(currentPosition, waypoint);
    currentPosition = waypoint;
  }

  return traveledDistance;
};

run({
  part1: {
    tests: [
      {
        input: `obbvb`,
        expected: 16,
      },
    ],
    solution: part1,
  },
  part2: {
    tests: [
      {
        input: `vrvbvg`,
        expected: 33,
      },
    ],
    solution: part2,
  },
  trimTestInputs: true,
  onlyTests: false,
});
