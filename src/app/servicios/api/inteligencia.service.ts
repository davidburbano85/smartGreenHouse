import { Injectable } from "@angular/core";
import { Observable } from "rxjs";

import { ENTORNO_IA } from "../../publico/interfaces/IEntorno";
import { BaseCrudService } from "./base-crud.service";
import { Resultado } from "../../publico/interfaces/apiInterfaces/IInteligencia";

@Injectable({
  providedIn: 'root'
})
export class InteligenciaService extends BaseCrudService<Resultado> {

  protected override endpoint =
    `${ENTORNO_IA.api.urlBase}/ejecutar`;

  protected override endpointSecundario =
    `${ENTORNO_IA.api.urlBase}/ejecutar`;

  ejecutar(invernaderoId: string): Observable<Resultado> {
    return this.http.post<Resultado>(
      this.endpoint,
      {
        invernaderoId: Number(invernaderoId)
      }
    );
  }
}