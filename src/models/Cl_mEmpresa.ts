import Cl_mPersonal from "./Cl_mPersonal";

export default class Cl_mEmpresa{
    private totalIncremento: number;
    private totalObreros: number;
    private totalEmpleados: number;

    constructor(){
        this.totalIncremento = 0;
        this.totalObreros = 0;
        this.totalEmpleados = 0;
    }

    procesar(e: Cl_mPersonal): void {
        this.totalEmpleados++;
        if (e.tipo == "obrero") {
            this.totalObreros++;
        }
        this.totalIncremento += e.incremento();
    }

    montoTotal(): number {
        return this.totalIncremento;
    }

    porcentaje(): number {
        return (this.totalObreros / this.totalEmpleados) * 100;
    }
    
}