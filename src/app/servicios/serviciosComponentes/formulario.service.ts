//src/app/servicios/serviciosComponentes/formulario.service.ts
import { Injectable } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { IUsuarioRespuesta } from '../../publico/interfaces/IUsuarioRespuesta';
import { ModoFormulario } from '../../publico/interfaces/IUsuarioRespuesta';

@Injectable({
  providedIn: 'root'
})
export class FormularioService {

  constructor(private fb: FormBuilder) {}


  crearFormulario(
    modo: ModoFormulario,
    datos?: IUsuarioRespuesta | null
  ): FormGroup {

    switch(modo) {

      case 'login':
        
        return this.fb.group({email: [
            datos?.email ?? '',
            [Validators.required, Validators.email]
          ],
          password: [
            '',
            Validators.required
          ]
        });


      case 'registro':
        return this.fb.group({
          nombre: [
            datos?.nombre ?? '',
            Validators.required
          ],
          email: [
            datos?.email ?? '',
            [Validators.required, Validators.email]
          ],
          password: [
            '',
            Validators.required
          ]
        });


      case 'editar':
        return this.fb.group({
          nombre: [
            datos?.nombre ?? '',
            Validators.required
          ],
          email: [
            datos?.email ?? '',
            [Validators.required, Validators.email]
          ]
        });
    }
  }
}