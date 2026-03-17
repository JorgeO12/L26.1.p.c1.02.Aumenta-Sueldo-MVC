export default class Cl_vPersonal {
    vista;
    inCedula;
    inSueldo;
    inTipo;
    lblnuevoSueldo;
    btAceptar;
    btCancelar;
    constructor() {
        this.vista = document.getElementById('vista');
        this.inCedula = document.getElementById('vista_inCedula');
        this.inSueldo = document.getElementById('vista_inSueldo');
        this.inTipo = document.getElementById('vista_inTipo');
        this.lblnuevoSueldo = document.getElementById('vista_lblnuevoSueldo');
        this.btAceptar = document.getElementById('vista_btAceptar');
        this.btCancelar = document.getElementById('vista_btCancelar');
        this.mostrar();
    }
    get cedula() {
        return +this.inCedula.value;
    }
    get sueldo() {
        return +this.inSueldo.value;
    }
    get tipo() {
        return this.inTipo.value.trim().toLowerCase();
    }
    reportarPersonal(empleado) {
        this.lblnuevoSueldo.innerHTML = `${empleado.nuevoSueldo()}`;
    }
    mostrar() {
        this.vista.hidden = false;
    }
    ocultar() {
        this.vista.hidden = true;
    }
}
