import { Request, Response } from "express";
import { Wallet } from "../entities/wallet-entity";
import { User } from "../entities/user-entity";
import { totalmem } from "os";


export const getWalletBalance = async (req: Request, res: Response) => {
    const { userId } = req.body;
    try {
        let wallet;

        if (userId) {
            wallet = await Wallet.findOne({ where: { user: { id: userId } } });

          if (!wallet) {
            return res.status(404).json({
                code: 404,
                status: "error",
                message: "Wallet not found"
          });
        }
        } else {
            wallet = await Wallet.find();
        }

        res.status(200).json({
            code: 200,
            status: "success",
            message: "Wallet retrieved successfully",
            data: wallet
        });
    } catch (error) {
        console.error("Error fetching wallet balance:", error);
        res.status(500).json({
            code: 500,
            status: "error",
            message: "Internal Server Error"
        });
    }

}


export const addWalletBalance = async (req: Request, res: Response) => {
  const { userId, amount } = req.body;

  try {
    // Check if user exists
    const user = await User.findOne({ where: { id: userId } });
    if (!user) {
      return res.status(404).json({
        code: 404,
        status: "error",
        message: "User not found",
      });
    }

    // Find wallet by relation
    let wallet = await Wallet.findOne({ where: { user: { id: userId } } });

    if (!wallet) {
      wallet = new Wallet();
      wallet.user = user; // link wallet to user
      wallet.balance = 0;
    }

    wallet.balance += amount;
    await wallet.save();

    res.status(200).json({
      code: 200,
      status: "success",
      message: "Wallet balance updated successfully",
      data: wallet,
    });
  } catch (error) {
    console.error("Error adding wallet balance:", error);
    res.status(500).json({
      code: 500,
      status: "error",
      message: "Internal Server Error",
    });
  }
};