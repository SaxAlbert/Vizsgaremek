interface IClub{
    id:number,
    name:string,
    isPrivate:boolean,
    maker:number
}

class Club implements IClub{
    private _id:number
    private _name:string
    private _isPrivate:boolean
    private _maker:number

    constructor(id:number,name:string,isPrivate:boolean,maker:number){
        this._id=id
        this._name=name
        this._isPrivate=isPrivate
        this._maker=maker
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
    get isPrivate(){
        return this._isPrivate
    }
    set isPrivate(value:boolean){
        this._isPrivate=value
    }
    get maker(){
        return this._maker
    }
    set maker(value:number){
        this._maker=value
    }
}