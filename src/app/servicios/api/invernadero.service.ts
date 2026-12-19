import { Injectable } from "@angular/core";
import { ENTORNO } from "../../publico/interfaces/IEntorno";
import { BaseCrudService } from "./base-crud.service";
import { IInvernadero } from "../../publico/interfaces/apiInterfaces/IInvernadero";

@Injectable({
  providedIn: 'root'
})

export class InvernaderoService extends BaseCrudService<IInvernadero> {
  // Aquí puedes agregar métodos para interactuar con la API de invernaderos
  // Por ejemplo, obtener la lista de invernaderos, crear uno nuevo, actualizar, eliminar, etc.
protected override endpoint =`${ENTORNO.api.urlBase}/Invernadero`;
protected override endpointSecundario = `${ENTORNO.api.urlBase}/Invernadero`;
}