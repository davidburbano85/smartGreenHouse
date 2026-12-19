import { Injectable } from "@angular/core";
import { IMediciones } from "../../publico/interfaces/apiInterfaces/IMediciones";
import { BaseCrudService } from "./base-crud.service";
import { ENTORNO } from "../../publico/interfaces/IEntorno";

@Injectable({
  providedIn: 'root'
})

export class MedicionService extends BaseCrudService<IMediciones> {
    protected override endpoint = `${ENTORNO.api.urlBase}/Medicion`;

    protected override endpointSecundario = `${ENTORNO.api.urlBase}/Medicion`;
}