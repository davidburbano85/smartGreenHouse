import { Injectable } from "@angular/core";
import { IControladorIoT } from "../../publico/interfaces/apiInterfaces/IControladorIoT";
import { BaseCrudService } from "./base-crud.service";
import { ENTORNO } from "../../publico/interfaces/IEntorno";

@Injectable({
  providedIn: 'root'
})
export class ControladorIoTService extends BaseCrudService<IControladorIoT> {
    protected override endpoint = `${ENTORNO.api.urlBase}/ControladorIoT/invernadero`;
    //los nombres de los endpoint deben ser el mismo de basecrudservice.ts pero con la ruta del controlador IoT
    protected override endpointSecundario = `${ENTORNO.api.urlBase}/ControladorIoT/invernadero`;


}