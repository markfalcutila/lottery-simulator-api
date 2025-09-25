import { Request, Response } from "express";
import { BetModel } from "../models/bet-model";
import { Bets } from "../entities/bet-entity";
import { Games } from "../entities/game-entity";

export const analyzeBets = async ( req: Request, res: Response)  => {
//   let bet: BetModel[] = [];
 const { gameId } = req.body;

  try{
    console.log("Starting bet analysis...");
    const status = "pending";

    if(!gameId){
      return res.status(400).json({
        code: 400,
        status: "error",
        message: "gameId is required"
      });
    }
        
    let game = await Games.findOne({ where: { id :gameId } });

    if (!game) return res.status(404).json({
        code: 404,
        status: "error",
        message: "Game not found"
    });

    // if game exists, proceed to analyze bets
    else{

      // fetch the bet data's first
      const bet = await Bets.find({ where: { status, gameId: game.id } });

      // if no bets found
      if(bet.length === 0){
        console.log("No bets found");
        res.status(404).json({
          code: 201,
          status: "success",
          gameCode: game.code,
          message: "No bets found"
        });
        return;
      }
        
      // valid numbers: 0 - 9
      const allNumbers = Array.from({ length: 10 }, (_, i) => i);

      // initialize counter for each number
      const counts: Record<number, number> = {};
      allNumbers.forEach(n => (counts[n] = 0));

      // count how many times each number appears
      bet.forEach((bet: BetModel) => {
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

    // return { PopularBet, LeastPicked, NeverPicked };
    res.status(200).json({
      code: 200,
      status: "success bet ",
      betCount: bet.length,
      data: {
        PopularBet,
        LeastPicked,
        NeverPicked
      }
    });
  }
}catch(error){
    console.error(error);
    res.status(500).json({
      code: 500,
      status: "error",
      message: "Internal Server Error"
    });
  }
  }
