// Written by tools/lanes.mjs. The lanes are those of OpenStreetMap (ODbL)
/** Which way each lane before the lights leads: [number of the street, 1 against the way it is drawn, one figure per lane as in src/game/turns.js, where that is, which light each has if not all the usual one] */
export const LANES = [[433,0,"322",[-2622,78]],[2474,0,"32",[2683,-1504]],[2509,0,"32",[2649,-1516]],[2531,0,"22",[2013,-2059]],[2826,0,"32",[1675,1862]],[4821,0,"36",[171,227]],[4826,0,"12",[66,36]],[5351,0,"22",[763,-1038]],[6458,0,"22",[3728,-186]],[6460,0,"14",[3708,-199]]];
/** Junctions with more than the two usual greens: [their number, which light stands for the first and the second of those] */
export const PLANS = [];
/** Their greens: seconds of a whole round, from, to */
export const GREENS = [];
/** Which lights have to be red there before people walk over the end of a street: [street, 1 for its beginning, lights] */
export const WALKS = [];
/** All their posts, in place of those in the pieces of the map: x, z in 1/50 m, where it looks in 1/1000, junction, light, 1 without a post of its own, metres of its arm, which arrow it shows, and the light and the arrow at the end of the arm if those are others */
export const POSTS = [];
