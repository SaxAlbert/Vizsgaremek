import type {IUser} from "./user.ts"

export const countElo=(user:IUser,opponent:IUser,score:number)=>{
    const expScore=1/(1+Math.pow(10,((opponent.elo-user.elo)/400)))
    let k=0
    switch(true){
        case (user.playedGames<30 && user.highestElo<2400) :
            k=40
            break;
        case (user.playedGames>=30 && user.highestElo<2400):
            k=20
            break;
        case (user.playedGames>=30 && user.highestElo>=2400):
            k=10
            break
    }
    user.elo=Math.floor(user.elo+k*(score-expScore))
    return user.elo
}

const highestElo=(user:IUser)=>{
    if(user.elo>user.highestElo){
        user.highestElo=user.elo
    }
}