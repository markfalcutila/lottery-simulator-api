import { Colors } from "../enum/color-enum";
// import { Draw } from "../models/draw-model";
import { v4 as uuidv4 } from "uuid";
import { MachineResult } from "../models/machineResult-model";
import { DrawResults } from "../entities/draw-entity";
import { Draw } from "../models/draw-model";
import { BetModel } from "../models/bet-model";

export const generateMachinesResult = (): Draw => {
  const machines: MachineResult[] = [];

  const colorValues = Object.values(Colors);

  for (let i = 1; i <= 4; i++) {
    const number = Math.floor(Math.random() * 10); // 0-9
    const color = colorValues[Math.floor(Math.random() * colorValues.length)];
    machines.push({ id: i, number, color });
  }

  return {
    machines,
    createdAt: new Date(),
  };
};



// export async function analyzeBets(bets: BetModel[]) {
//   // valid numbers: 0 - 9
//   const allNumbers = Array.from({ length: 10 }, (_, i) => i);

//   // initialize counter for each number
//   const counts: Record<number, number> = {};
//   allNumbers.forEach(n => (counts[n] = 0));

//   // count how many times each number appears
//   bets.forEach((bet: BetModel) => {
//     if (Array.isArray(bet.betOn)) {
//       bet.betOn.forEach((num: number) => {
//         if (counts.hasOwnProperty(num)) {
//           counts[num]++;
//         }
//       });
//     }
//   });

//   // Prepare result arrays
//   const PopularBet: number[] = [];
//   const LeastPicked: number[] = [];
//   const NeverPicked: number[] = [];

//   allNumbers.forEach(n => {
//     if (counts[n] === 0) NeverPicked.push(n);
//     else if (counts[n] === 1) LeastPicked.push(n);
//     else if (counts[n] >= 2) PopularBet.push(n);
//   });

//   return { PopularBet, LeastPicked, NeverPicked };
// }
