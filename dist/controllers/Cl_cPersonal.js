import Cl_mPersonal from "../models/Cl_mPersonal.js";
import Cl_vPersonal from "../views/Cl_vPersonal.js";
export default class Cl_cPersonal {
    vista = new Cl_vPersonal();
    callback;
    constructor({ callback }) {
        this.callback = callback;
        this.vista.btAceptar.onclick = () => this.btAceptarOnClick();
        this.vista.btCancelar.onclick = () => this.btCancelarOnClick();
    }
    btCancelarOnClick() {
        this.callback(null);
        this.vista.ocultar();
    }
    btAceptarOnClick() {
        this.callback(new Cl_mPersonal(this.vista.cedula, this.vista.sueldo, this.vista.tipo));
        this.vista.ocultar();
    }
}
