import { Bets } from "../entities/bet-entity";
import { DrawResults } from "../entities/draw-entity";


export async function checkWinnerService(drawId: string ){
    try {
        const draw = await DrawResults.findOne({ where: { drawId } });

        if(!draw) throw new Error('Draw not found');

        const bets = await Bets.find({ where: { status: "pending" } });

        // convert betOn to numbers
        const drawNumbers = draw.machines.map(m => m.number).sort();

        // store winners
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
                    // drawNumbers,
                    amount: bet.amount,
                    prize: bet.amount * 2 // 💡 example multiplier
                });
            }

            // update bet status
            bet.status = isWinner ? "won" : "lost";
            await bet.save();

        }

    return winners; // return the full list, not just a boolean


    }
    catch(error){
        throw new Error('Error checking winners');
    }
}