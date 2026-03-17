import Cl_mEmpresa from "../models/Cl_mEmpresa.js";
import Cl_mPersonal from "../models/Cl_mPersonal.js";

export default class Cl_vEmpresa{
    vista: HTMLElement;
    lblmontoTotal: HTMLElement;
    lblPorcentaje: HTMLElement;
    btAceptar: HTMLButtonElement;
    lblSalidaEmpleados: HTMLElement
 
    constructor() {
        this.vista = document.getElementById("vistae") as HTMLElement;
        this.lblmontoTotal = document.getElementById("vistae_lblmontoTotal") as HTMLElement;
        this.lblPorcentaje = document.getElementById("vistae_lblPorcentaje") as HTMLElement;
        this.btAceptar = document.getElementById("vistae_btAceptar") as HTMLButtonElement;
        this.lblSalidaEmpleados = document.getElementById("vistae_lblSalidaEmpleados") as HTMLElement;
        this.mostrar();

    }

    reportar({calculo, empleados}: {calculo: Cl_mEmpresa, empleados: Cl_mPersonal} ){
    this.lblSalidaEmpleados.innerHTML += `La cédula ${empleados.cedula} tiene nuevo sueldo de $${empleados.nuevoSueldo()}<br>`;     
    this.lblmontoTotal.innerHTML = `${calculo.montoTotal().toFixed(2)}`;
    this.lblPorcentaje.innerHTML = `${calculo.porcentaje().toFixed(2)}%`;
   

    }

    mostrar(){
        this.vista.hidden = false;
    }

    ocultar(){
        this.vista.hidden = true;
    }

}

    

