import { Request, Response } from "express";
import { generateMachinesResult } from "../services/drawService";
import { DrawResults } from "../entities/draw-entity";
import { rmSync } from "fs";
import { error } from "console";
import { Bets } from "../entities/bet-entity";
import { checkWinnerService } from "../services/checkWinner-service";
import { Games } from "../entities/game-entity";

export const drawResult = async (req: Request, res: Response) => {

  const {
    gameId, 
     result1 , result2, result3, result4,
     color1, color2, color3, color4
  } = req.body;

  // store manual result if provided
  let machines: { 
      id: number , 
      number: number , 
      color: string 
  }[];

  try{

    let result;

    const game = await Games.findOne({ where: { id: gameId } });
    if(!game){
        return res.status(404).json({
            code: 404,
            status: "error",
            message: "Game not found"
        });
    }

    // if result is provided, use it
    if(result1 && result2 && result3 && result4){

      console.log("Manual result provided");
      result = DrawResults.create({

        gameId: game.id,
        // manual results
        machines : [
          { id: 1, number: result1, color: color1},
          { id: 2, number: result2, color: color2},
          { id: 3, number: result3, color: color3},
          { id: 4, number: result4, color: color4}
        ]
      });
      await result.save();
    }
    else{
      console.log("No manual result provided, generating...");
      // if any of the results is missing, return error
      const draw = await generateMachinesResult();

      result = DrawResults.create({
        machines: draw.machines,
        gameId: game.id,
        createdAt: draw.createdAt,
      });
      await result.save();
     
    }

    // call winners check here
    const winner = await checkWinnerService(result.drawId)

    // response
    res.json({
      code: 200,
      status: "success",
      drawResults: result,
      winners: winner
    });
    
  }catch(error){
    res.status(500).json({
      code: 500,
      status: "error",
      message: "Internal Server Error"
    });
  }
 
};

export const getAllDraws = async (req: Request, res: Response) => {
  const { drawId } = req.body;
  try {
    let draws;
    if(drawId){
      draws = await DrawResults.findOne({ where: { drawId } });
    }else{
      draws = await DrawResults.find();
    }
    
    res.status(200).json({
      code: 200,
      status: "success",
      message: "Draws retrieved successfully",
      data: draws
    });
  }catch(error){
    res.status(500).json({
      code: 500,
      status: "error",
      message: "Internal Server Error"
    });
  }
};

export const checkWinners = async (req: Request, res: Response) => {
  try {

    const { drawId } = req.body;

    const draw = await DrawResults.findOne({ where: { drawId } });

    // check if draw exists
    if (!draw) {
      return res.status(404).json({
        code: 404,
        status: "error",
        message: "Draw not found"
      });
    }

    const bets = await Bets.find({ where: { status: "pending" } });

    // check if user has any pending bets
    if(bets.length === 0){
      return res.status(404).json({
        code: 404,
        status: "error",
        message: "No pending bets found for this user"
      });
    }

    // convert betOn to numbers
    const drawNumbers = draw.machines.map(m => m.number);

    console.log("Draw Numbers:", drawNumbers);

    // winner list
    const winners: any[] = [];

    for(const bet of bets){

      const betNumbers = [...bet.betOn].map(Number).sort();

      // compare if all numbers match (ignored order)
      const isWinner = JSON.stringify(betNumbers) === JSON.stringify(drawNumbers);

      if(isWinner){
         // add to winner list
          winners.push({
            betId: bet.id,
            betNumbers: bet.betOn,
            drawNumbers,
            amount: bet.amount,
            prize: bet.amount * 2 // 💡 example multiplier
          });
      }

      // update bet status
      bet.status = isWinner ? "won" : "lost";
      await bet.save();
    }

    res.status(200).json({
      code: 200,
      status: "success",
      message: "Checked winners successfully",
      data: {
        drawId,
        winners,
        totalWinners: winners.length
      }
    });


  }catch(error){
    res.status(500).json({
      code: 500,
      status: "error",
      message: "Internal Server Error"
    });
  } 

}

export const getAllWinners = async (req: Request, res: Response) => {

  try {
    const winners = await Bets.find({ where: { status: "won" } });
    res.status(200).json({
      code: 200,
      status: "success",
      message: "Winners retrieved successfully",
      total: winners.length,
      data: winners
    });

  }catch(error){
    res.status(500).json({
      code: 500,
      status: "error",
      message: "Internal Server Error"
    });
  }

}
