interface IPhantom{
    id:number,
    name: string,
    elo:number,
    clubId:number
}

class Phantom implements IPhantom{
    private _id:number
    private _name: string
    private _elo:number
    private _clubId:number

    constructor(id:number,name: string,elo:number,clubId:number){
        this._id=id
        this._name=name
        this._elo=elo
        this._clubId=clubId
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
    get clubId(){
        return this._clubId
    }
    set clubId(value:number){
        this._clubId=value
    }
}