import { Router } from 'express';
import { checkWinners, drawResult, getAllDraws, getAllWinners } from '../controllers/draw-controller';
import { bets, getAllBets } from '../controllers/bet-controller';
import { createUser, getUserById, getUsers } from '../controllers/user-controller';
import { get } from 'http';
import { addWalletBalance, getWalletBalance } from '../controllers/wallet-controller';
import { analyzeBets } from '../controllers/analytics-controller';
import { createGame, getGames } from '../controllers/games-controller';

const router = Router();


// users
router.post('/createUser', createUser);
router.post('/getUsers', getUsers);
router.post('/getUserById', getUserById);

// wallet
router.post('/getWalletBalance', getWalletBalance); 
router.post('/addWalletBalance', addWalletBalance);

// bet
router.post('/bets', bets);
router.post('/getAllBets', getAllBets);

// draws
router.post('/drawResult', drawResult);
router.post('/getAllDraws', getAllDraws);

// check the winners 
router.post('/checkWinners', checkWinners);
router.post("/getAllWinners", getAllWinners);

// analytics
router.post("/analyzeBets", analyzeBets);

// games 
router.post("/createGame", createGame);
router.post("/getGames", getGames);


export default router;
