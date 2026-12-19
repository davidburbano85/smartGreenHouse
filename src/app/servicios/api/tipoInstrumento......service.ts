import { Injectable } from "@angular/core";
import { ITipoInstrumento } from "../../publico/interfaces/apiInterfaces/ITipoInstrumento";
import { BaseCrudService } from "./base-crud.service";
import { ENTORNO } from "../../publico/interfaces/IEntorno";

@Injectable({
  providedIn: 'root'
})
export class TipoInstrumentoService extends BaseCrudService<ITipoInstrumento> {
    protected override endpoint=`${ENTORNO.api.urlBase}/TipoInstrumento`;
    protected override endpointSecundario= `${ENTORNO.api.urlBase}/TipoInstrumento/id`;//modificar si es necesario
}