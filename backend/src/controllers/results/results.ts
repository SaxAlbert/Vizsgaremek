interface IResult{
    id:number,
    player_id:number,
    player_point:number
}

class Result implements IResult{
    private _id:number
    private _player_id:number
    private _player_point:number

    constructor(id:number,player_id:number,player_point:number){
        this._id=id,
        this._player_id=player_id
        this._player_point=player_point
    }

    get id(){
        return this._id
    }
    set id(value:number){
        this._id=value
    }
    get player_id(){
        return this._player_id
    }
    set player_id(value:number){
        this._player_id=value
    }
    get player_point(){
        return this._player_point
    }
    set player_point(value:number){
        this._player_point=value
    }
}