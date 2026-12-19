import { Injectable, signal } from "@angular/core";


@Injectable({
    providedIn: 'root'
})
export class CargaService {

    //esto es para los temas claro y oscuro
    private estado = signal(false);
    cargando = this.estado.asReadonly();


    mostrar() {
        this.estado.set(true);
    }
    ocultar() {
        this.estado.set(false);
    }


}