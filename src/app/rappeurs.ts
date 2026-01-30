export class rappeurs{
    id !: number;
    hp !: number;
    cp !: number;
    name !: string;
    picture !: string;
    types !: Array<string>;
    created !: Date; 
    
    constructor(
        name:string = "freeze corleone",
        picture:string = "data:image/jpeg;base64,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",
        types:Array<string> = ['trap'],
        hp:number = 100,
        cp:number = 10,
        created:Date = new Date(),
    ){
        this.name = name;
        this.picture = picture;
        this.types = types;
        this.hp = hp;
        this.cp = cp;
        this.created = created;
    }

}