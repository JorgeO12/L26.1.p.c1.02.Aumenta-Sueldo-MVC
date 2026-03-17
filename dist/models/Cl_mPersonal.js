export default class Cl_mPersonal {
    _cedula;
    _sueldo;
    _tipo;
    constructor(cedula, sueldo, tipo) {
        this._cedula = cedula;
        this._sueldo = sueldo;
        this._tipo = tipo;
    }
    set cedula(cedula) {
        this._cedula = cedula;
    }
    get cedula() {
        return this._cedula;
    }
    set sueldo(sueldo) {
        this._sueldo = sueldo;
    }
    get sueldo() {
        return this._sueldo;
    }
    set tipo(tipo) {
        this._tipo = tipo;
    }
    get tipo() {
        return this._tipo;
    }
    incremento() {
        if (this.tipo == "obrero") {
            return this.sueldo * 0.20;
        }
        else
            return this.sueldo * 0.10;
    }
    nuevoSueldo() {
        return this.sueldo + this.incremento();
    }
}
