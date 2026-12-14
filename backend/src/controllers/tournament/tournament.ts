interface ITournament{
    id:number,
    rounds:number,
    result:number
}
class Tournament implements ITournament{
    readonly _id:number
    private _rounds:number
    private _result:number

    constructor(id:number,rounds:number,result:number){
        this._id=id,
        this._rounds=rounds
        this._result=result
    }

    get id(){
        return this._id
    }
    get rounds(){
        return this._rounds
    }
    set rounds(value:number){
        this._rounds=value
    }
    get result(){
        return this._result
    }
    set result(value:number){
        this._result=value
    }
}