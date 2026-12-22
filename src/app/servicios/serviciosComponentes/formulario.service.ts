import { Injectable } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { IUsuarioRespuesta, ModoFormulario } from '../../publico/interfaces/IUsuarioRespuesta';
import { IInvernadero } from '../../publico/interfaces/apiInterfaces/IInvernadero';
import { IControladorIoT } from '../../publico/interfaces/apiInterfaces/IControladorIoT';
import { ITipoInstrumento } from '../../publico/interfaces/apiInterfaces/ITipoInstrumento';
import { IInstrumento } from '../../publico/interfaces/apiInterfaces/IInstrumento';
import { IMediciones } from '../../publico/interfaces/apiInterfaces/IMediciones';
@Injectable({
  providedIn: 'root'
})
export class FormularioService {

  constructor(private fb: FormBuilder) { }
//esto es para usuarios
  crearFormulario(
    modo: ModoFormulario,
    datos?: IUsuarioRespuesta | null
  ): FormGroup {

    switch (modo) {



      case 'login':

        return this.fb.group({
          email: [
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
            datos?.correo ?? '',
            [Validators.required, Validators.email]
          ],
          activo: [
            datos?.activo ?? true,
            Validators.required
          ]
        });

      default:
        throw new Error(`Modo de formulario no soportado: ${modo}`);
    }
  }
//esto es para features
  actualizarFormulario(
    id: string,
    datos?: unknown
  ): FormGroup {

    switch (id) {

      case 'invernadero': {
        const invernadero = datos as Partial<IInvernadero> | null;
        return this.fb.group({
          id: [
            invernadero?.id ?? '',
          ],

          nombre: [
            invernadero?.nombre ?? '',
            Validators.required
          ],

          ubicacion: [
            invernadero?.ubicacion ?? '',
            Validators.required
          ],

          activo: [
            invernadero?.activo ?? true,
            Validators.required
          ]
        });
      }

      case 'controlador-io-t':{
        const controladorIoT = datos as Partial<IControladorIoT> | null;
        return this.fb.group({
          id: [
            controladorIoT?.id ?? '',
          ],

          invernaderoId: [
            controladorIoT?.invernaderoId ?? '',
            
          ],

          nombre: [
            controladorIoT?.nombre ?? '',
            Validators.required
          ],

          ubicacion: [
            controladorIoT?.ubicacion ?? '',
            Validators.required
          ],

          referencia: [
            controladorIoT?.referencia ?? '',
            Validators.required
          ],

          descripcion:[
            controladorIoT?.descripcion ??'',
            Validators.required
          ],
            activo: [
            controladorIoT?.activo ?? true,
            Validators.required
          ],
      });
      }

      case 'tipo-instrumento':
        const tipoInstrumento = datos as Partial<ITipoInstrumento> | null;

        return this.fb.group({
          id: [
            tipoInstrumento?.id ?? '',
          ],

          nombre: [
            tipoInstrumento?.nombre ?? '',
            Validators.required
          ],

          descripcion: [
            tipoInstrumento?.descripcion ?? '',
            Validators.required
          ],
          unidadMedida: [
            tipoInstrumento?.unidadMedida ?? '',
            Validators.required
          ],
          activo: [
            tipoInstrumento?.activo ?? true,
            Validators.required
          ]
        });

      case 'instrumento':
        const instrumento = datos as Partial<IInstrumento> | null;


        return this.fb.group({
          id: [
            instrumento?.id ?? '',
          ],
          controladorId: [
            instrumento?.controladorId ?? '',
          ],
          tipoInstrumentoId: [
            instrumento?.tipoInstrumentoId ?? '',
          ],
          referencia: [
            instrumento?.referencia ?? '',
            Validators.required
          ],
           nuevaReferencia: [
            '',//esto solo es para crear un nuevo input de referencia en el formulario
          ],
          activo: [
            instrumento?.activo ?? true,
            Validators.required
          ],
          estado: [
            instrumento?.estado ?? 'bueno',
            Validators.required
          ],
          



        });

      case 'medicion':
        const medicion = datos as Partial<IMediciones> | null;

        return this.fb.group({
          id: [
            medicion?.id ?? '',
          ],
          instrumentoId: [
            medicion?.instrumentoId ?? '',
            Validators.required
          ],
          coordenadaX: [
            medicion?.coordenadaX ?? '',
            Validators.required
          ],
          coordenadaY: [
            medicion?.coordenadaY ?? '',
            Validators.required
          ],
          cantidad: [
            medicion?.cantidad ?? '',
            Validators.required
          ],

        });

      case 'inteligencia':

        return this.fb.group({});

      case 'socket':

        return this.fb.group({});

      default:
        throw new Error(`Formulario Feature no soportado: ${id}`);
    }
  }
}