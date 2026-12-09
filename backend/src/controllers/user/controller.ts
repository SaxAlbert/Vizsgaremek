import type {IUser} from "./user.ts"

const countElo=(user:IUser,opponent:IUser,score:number)=>{
    
    if(user.playedGames<30 && user.highestElo<2400){
        const expScore=1/(1+Math.pow(10,((opponent.elo-user.elo)/400)))
        user.elo=user.elo+40*(score-expScore)
    }
    else if(user.playedGames>30 && user.highestElo<2400){
        const expScore=1/(1+Math.pow(10,((opponent.elo-user.elo)/400)))
        user.elo=user.elo+20*(score-expScore)
    }
    else if(user.playedGames>30 && user.highestElo>=2400){
        const expScore=1/(1+Math.pow(10,((opponent.elo-user.elo)/400)))
        user.elo=user.elo+10*(score-expScore)
    }
}

const highestElo=(user:IUser)=>{
    if(user.elo>user.highestElo){
        user.highestElo=user.elo
    }
}