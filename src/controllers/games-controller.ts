import { Request, Response } from "express";
import { Games } from "../entities/game-entity";

export const createGame = async (req: Request, res: Response) => {

    const { code, name, description, isActive } = req.body;

    try{
        if(!code || !name || !description || isActive === undefined){
            return res.status(400).json({
                code: 400,
                status: "error",
                message: "Missing required fields"
            });
        }

        const game = await Games.findOne({ where: { code } });

        if(game){
            return res.status(400).json({
                code: 400,
                status: "error",
                message: "Game with this code already exists"
            });
        }

        const newGame = Games.create({
            code,
            name,
            description,
            isActive
        });

        await newGame.save();

        return res.status(201).json({
            code: 201,
            status: "success",
            data: newGame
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

export const getGames = async (req: Request, res: Response) => {
    const { id, code } = req.body;
    try{

        let game; 
        if(id){
            game = await Games.findOne({ where: { id } });
            if (!game) return res.status(404).json({
                code: 404,
                status: "error",
                message: "Game not found"
            });
        }
        if(code){
            game = await Games.findOne({ where: { code } });
            if (!game) return res.status(404).json({
                code: 404,
                status: "error",
                message: "Game not found"
            });
        }
        if(!code && !id){
            // find all
            game = await Games.find();
        }

        return res.status(200).json({
            code: 200,
            status: "success",
            data: game
        });
        
        
    }catch(error){
        console.error(error);
        res.status(500).json({
            code: 500,
            status: "error",
            message: "Internal Server Error"    
        });
    }
}