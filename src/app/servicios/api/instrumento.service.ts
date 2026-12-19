import { Injectable } from "@angular/core";
import { BaseCrudService } from "./base-crud.service";
import { ENTORNO } from "../../publico/interfaces/IEntorno";
import { IInstrumento } from "../../publico/interfaces/apiInterfaces/IInstrumento";
import { Observable } from "rxjs";

@Injectable({
  providedIn: 'root'
})
 export class InstrumentoService  extends BaseCrudService<IInstrumento>{
    protected override endpoint = `${ENTORNO.api.urlBase}/Instrumento`;
    protected override endpointSecundario = `${ENTORNO.api.urlBase}/Instrumento`;

    obtenerPorInvernadero(invernaderoId: string) :Observable<IInstrumento[]> {
      return this.http.get<IInstrumento[]>(this.endpoint,
        
        { params: { invernaderoId: invernaderoId } });

    }
}