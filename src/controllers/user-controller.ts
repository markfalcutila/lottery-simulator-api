import { Request, Response } from "express";
import { User } from "../entities/user-entity";


export const createUser = async (req: Request, res: Response) => {

    const { name, username, password } = req.body;
    console.log("Request body:", req.body);

    try {

        if (!name || !username || !password) {
            return res.status(400).json({
                code: 400,
                status: "error",
                message: "Missing required fields"
            });
        }

        const findUser = await User.findOne({ where: { username } });

        console.log("Find user:", findUser);

        if(findUser){
            console.log("User already exists");
            return res.status(401).json({
                code: 401,
                status: "error",
                message: "User already exists"
            });
        }

        // const newUser = ({ name, username, password, isActive: true });

        const newUser = User.create({
            name: name,
            username: username,
            password: password,
            isActive: true
        });
        await newUser.save();

        res.status(201).json({
            code: 201,
            status: "success",
            message: "User created successfully",
            data: newUser
        });
    }
    catch (error) { 
        console.error("Error creating user:", error);
         res.status(500).json({
            code: 500,
            status: "error",
            message: "Internal Server Error"
        });
    }
}

export const getUsers = async (req: Request, res: Response) => {
    try {
        const users = await User.find();
        res.status(200).json({
            code: 200,
            status: "success",
            message: "Users retrieved successfully",
            data: users
        });
    }
    catch (error) {
        console.error("Error fetching users:", error);
        res.status(500).json({
            code: 500,
            status: "error",
            message: "Internal Server Error"
        });
    }
}

export const getUserById = async (req: Request, res: Response) => {
    const { id } = req.body;
    try {
        const user = await User.findOne({ where: { id } });
        if (!user) {
            return res.status(404).json({
                code: 404,
                status: "error",
                message: "User not found"
            });
        }

        res.status(200).json({
            code: 200,
            status: "success",
            message: "User retrieved successfully",
            data: user
        });
    } catch (error) {
        console.error("Error fetching user by ID:", error);
        res.status(500).json({
            code: 500,
            status: "error",
            message: "Internal Server Error"
        });

    }
}
