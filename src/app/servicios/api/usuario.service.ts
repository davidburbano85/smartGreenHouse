// src/app/servicios/api/usuario.service.ts

import { Injectable } from '@angular/core';

import { BaseCrudService } from './base-crud.service';
import { ENTORNO } from '../../publico/interfaces/IEntorno';
import { IUsuario } from '../../publico/interfaces/apiInterfaces/IUsuario';

@Injectable({
  providedIn: 'root'
})
export class UsuarioService extends BaseCrudService<IUsuario> {

  protected override endpoint =`${ENTORNO.api.urlBase}/Usuario`;
  protected override endpointSecundario = `${ENTORNO.api.urlBase}/Usuario`;
 
}