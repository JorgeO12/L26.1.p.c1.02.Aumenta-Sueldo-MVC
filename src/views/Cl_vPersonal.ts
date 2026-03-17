import Cl_mPersonal from "../models/Cl_mPersonal.js";

export default class Cl_vPersonal {
    vista: HTMLElement
    inCedula: HTMLInputElement
    inSueldo: HTMLInputElement
    inTipo: HTMLInputElement
    lblnuevoSueldo: HTMLElement
    btAceptar: HTMLButtonElement
    btCancelar: HTMLButtonElement

    constructor() {
        this.vista = document.getElementById('vista') as HTMLElement
        this.inCedula = document.getElementById('vista_inCedula') as HTMLInputElement
        this.inSueldo = document.getElementById('vista_inSueldo') as HTMLInputElement
        this.inTipo = document.getElementById('vista_inTipo') as HTMLInputElement
        this.lblnuevoSueldo = document.getElementById('vista_lblnuevoSueldo') as HTMLElement
        this.btAceptar = document.getElementById('vista_btAceptar') as HTMLButtonElement
        this.btCancelar = document.getElementById('vista_btCancelar') as HTMLButtonElement
        this.mostrar();
    }

    get cedula(): number {
        return +this.inCedula.value;
    }

    get sueldo(): number {
        return +this.inSueldo.value;
    }

    get tipo(): string {
        return this.inTipo.value.trim().toLowerCase();
    }

    reportarPersonal(empleado: Cl_mPersonal)
    {
        this.lblnuevoSueldo!.innerHTML = `${empleado.nuevoSueldo()}`
    }

    mostrar() {
        this.vista.hidden = false
    }

    ocultar() {
        this.vista.hidden = true
    }

}