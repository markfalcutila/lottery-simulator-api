import { Request, Response } from "express";
import { User } from "../entities/user-entity";
import { Wallet } from "../entities/wallet-entity";
import { Bets } from "../entities/bet-entity";
import { analyzeBets } from "../services/analyzeBets-service";
import { Games } from "../entities/game-entity";

export const bets = async(req: Request, res: Response) => {

    try{
        const { userId, amount, betOn, gameId } = req.body;

        // Validate input
        if (!userId || !amount || !betOn || !gameId) {
            return res.status(400).json({
                code: 400,
                status: "error",
                message: "Missing required fields"
            });
        }

        const game = await Games.findOne({ where: { id: gameId } });
        if(!game){
            return res.status(404).json({
                code: 404,
                status: "error",
                message: "Game not found"
            });
        }

        // convert betOn to numbers
        const betNumbers = betOn.map((n: any) => Number(n));

        // find user
        const findUser = await User.findOne({ where: { id: userId } });

        if (!findUser) {
            return res.status(404).json({
                code: 404,
                status: "error",
                message: "User not found"
            });
        }

        const checkBalance = await Wallet.findOne({ where: { user: { id: findUser.id } } });
        if(!checkBalance){
            return res.status(404).json({
                code: 404,
                status: "error",
                message: "Wallet not found"
            });
        }
        // Check if sufficient balance
        if(checkBalance.balance < amount){
            return res.status(400).json({
                code: 400,
                status: "error",
                message: "Insufficient balance"
            });
        }
        // Deduct amount from wallet
        checkBalance.balance -= amount;
        await checkBalance.save();

        // save bet
        const newBet = Bets.create({
            userId: findUser.id,
            amount: amount,
            betOn: betNumbers, 
            gameId: game.id,
            status: "pending",
        });
        await newBet.save();
        

        res.status(200).json({
            code: 200,
            status: "success",
            message: "Bet placed successfully",
            data: {
                betOn: betOn,
                amount_bet: amount,
                current_balance: checkBalance.balance,
                userId: findUser.id,
                userName : findUser.username,
                gameDetails: { id: game.id, code: game.code} 
            }
        });
    }
    catch(error){
        console.error(error);
        res.status(500).json({
            code: 500,
            status: "error",
            message: "Internal Server Error"
        });
    }

};


export const getAllBets = async(req: Request, res: Response) => {

    const { status, gameId } = req.body;
 
    try{

        let bets;
        let game; 
        

        game = await Games.findOne({ where: { id: gameId } });
        if (!game) return res.status(404).json({
            code: 404,
            status: "error",
            message: "Game not found"
        });
        
        if(status){
            bets = await Bets.find({ where: { status, gameId } });

            if(bets){
                console.log("Bets found with status filter:", bets.length);
                let analys = await analyzeBets(bets);
                console.log("Analysis result:", analys);
            }

        }else{
            // no status filter, get all
            bets = await Bets.find();
        }
        res.status(200).json({
            code: 200,
            status: "success",
            message: "Bets retrieved successfully",
            total: bets.length,
            data: bets
        });

    }
    catch(error){
        console.error(error);
        res.status(500).json({
            code: 500,
            status: "error",
            message: "Internal Server Error"
        });
    }
}




