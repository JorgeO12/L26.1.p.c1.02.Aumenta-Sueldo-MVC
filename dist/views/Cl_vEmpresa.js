export default class Cl_vEmpresa {
    vista;
    lblmontoTotal;
    lblPorcentaje;
    btAceptar;
    lblSalidaEmpleados;
    constructor() {
        this.vista = document.getElementById("vistae");
        this.lblmontoTotal = document.getElementById("vistae_lblmontoTotal");
        this.lblPorcentaje = document.getElementById("vistae_lblPorcentaje");
        this.btAceptar = document.getElementById("vistae_btAceptar");
        this.lblSalidaEmpleados = document.getElementById("vistae_lblSalidaEmpleados");
        this.mostrar();
    }
    reportar({ calculo, empleados }) {
        this.lblSalidaEmpleados.innerHTML += `La cédula ${empleados.cedula} tiene nuevo sueldo de $${empleados.nuevoSueldo()}<br>`;
        this.lblmontoTotal.innerHTML = `${calculo.montoTotal().toFixed(2)}`;
        this.lblPorcentaje.innerHTML = `${calculo.porcentaje().toFixed(2)}%`;
    }
    mostrar() {
        this.vista.hidden = false;
    }
    ocultar() {
        this.vista.hidden = true;
    }
}
