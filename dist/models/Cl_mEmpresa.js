export default class Cl_mEmpresa {
    totalIncremento;
    totalObreros;
    totalEmpleados;
    constructor() {
        this.totalIncremento = 0;
        this.totalObreros = 0;
        this.totalEmpleados = 0;
    }
    procesar(e) {
        this.totalEmpleados++;
        if (e.tipo == "obrero") {
            this.totalObreros++;
        }
        this.totalIncremento += e.incremento();
    }
    montoTotal() {
        return this.totalIncremento;
    }
    porcentaje() {
        return (this.totalObreros / this.totalEmpleados) * 100;
    }
}
