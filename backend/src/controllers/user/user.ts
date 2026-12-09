export interface IUser{
    /**
    elo: felhasználó élő pontszáma,
    playedGames:felhasználó által lejátszott mérkőzések száma
     */
    id:number,
    name:string,
    elo:number,
    highestElo:number,
    email:string,
    passwordHash:string,
    playedGames:number
}

export class User implements IUser{
    private _id:number;
    private _name:string;
    private _elo:number;
    private _highestElo:number;
    private _email:string;
    private _passwordHash:string;
    private _playedGames:number

    constructor(id:number,name:string,elo:number,highestElo:number,email:string,passwordHash:string,playedGames:number){
        this._id=id,
        this._name=name,
        this._elo=elo,
        this._highestElo=highestElo
        this._email=email,
        this._passwordHash=passwordHash,
        this._playedGames=playedGames
    }

    get id(){
        return this._id
    }
    set id(value:number){
        this._id=value
    }
    get name(){
        return this._name
    }
    set name(value:string){
        this._name=value
    }
    get elo(){
        return this._elo
    }
    set elo(value:number){
        this._elo=value
    }
    get highestElo(){
        return this._highestElo
    }
    set highestElo(value:number){
        this._highestElo=value
    }
    get email(){
        return this._email
    }
    set email(value:string){
        this._email=value
    }
    get passwordHash(){
        return this._passwordHash
    }
    set passwordHash(value:string){
        this._passwordHash=value
    }
    get playedGames(){
        return this._playedGames
    }
    set playedGames(value:number){
        this._playedGames=value
    }
}