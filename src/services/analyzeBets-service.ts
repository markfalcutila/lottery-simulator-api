import { BetModel } from "../models/bet-model";


export async function analyzeBets(bets: BetModel[]) {
  // valid numbers: 0 - 9
  const allNumbers = Array.from({ length: 10 }, (_, i) => i);

  // initialize counter for each number
  const counts: Record<number, number> = {};
  allNumbers.forEach(n => (counts[n] = 0));

  // count how many times each number appears
  bets.forEach((bet: BetModel) => {
    if (Array.isArray(bet.betOn)) {
      bet.betOn.forEach((num: number) => {
        if (counts.hasOwnProperty(num)) {
          counts[num]++;
        }
      });
    }
  });

  // Prepare result arrays
  const PopularBet: number[] = [];
  const LeastPicked: number[] = [];
  const NeverPicked: number[] = [];

  allNumbers.forEach(n => {
    if (counts[n] === 0) NeverPicked.push(n);
    else if (counts[n] === 1) LeastPicked.push(n);
    else if (counts[n] >= 2) PopularBet.push(n);
  });

  return { PopularBet, LeastPicked, NeverPicked };
}
