export default class Cl_mPersonal {
    private _cedula: number;
    private _sueldo: number;
    private _tipo: string;

    constructor(cedula: number, sueldo: number, tipo: string) {
        this._cedula = cedula;
        this._sueldo = sueldo;
        this._tipo = tipo;
    }

    set cedula(cedula: number) {
        this._cedula = cedula;
    }

    get cedula(): number {
        return this._cedula;
    }

    set sueldo(sueldo: number) {
        this._sueldo = sueldo;
    }

    get sueldo(): number {
        return this._sueldo;
    }

    set tipo(tipo: string) {
        this._tipo = tipo;
    }

    get tipo(): string {
        return this._tipo;
    }
    
    incremento(): number {
        if (this.tipo == "obrero") {
            return this.sueldo * 0.20 
        } 
            else 
            return this.sueldo * 0.10
            
        }

        nuevoSueldo(): number {
            return this.sueldo + this.incremento();
        }
    }

