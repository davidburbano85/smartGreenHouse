import { Component, inject, input, output } from '@angular/core';
import { ControladorIoTService } from '../../../servicios/api/controladorIoT.service';
import { fechaLocalMapper } from '../../../publico/utils/fecha-local-mapper';
import { IControladorIoT } from '../../../publico/interfaces/apiInterfaces/IControladorIoT';
import { IEventoFormularioFeatures } from '../../../publico/interfaces/IUsuarioRespuesta';
import { InvernaderoYControlService } from '../../../servicios/estados/invernaderoYControl.service';

@Component({
  selector: 'app-controlador-io-tcomponent',
  standalone: true,
  imports: [],
  templateUrl: './controlador-io-tcomponent.html',
  styleUrl: './controlador-io-tcomponent.scss',
})
export class ControladorIoTComponent {
  private controladorIoTServicio = inject(ControladorIoTService);
  private contexto = inject(InvernaderoYControlService);

  controladorIoT = this.contexto.controladoresIoT;
  modoSeleccion = input(false);

  datosCargados = output<object[]>();
  controladorIoTCargado = output<IControladorIoT>();
  enviarFeature = output<IEventoFormularioFeatures>();

  ngOnInit(): void {
    this.cargarControladorIoT(this.controladorIoT());
  }

  cargarControladorIoT(controladores: IControladorIoT[]): void {
    const fechaControladores = controladores.map(controlador => ({
      ...controlador,
      createdAt: fechaLocalMapper(controlador.createdAt),
      updatedAt: fechaLocalMapper(controlador.updatedAt),
      ultimaConexion: fechaLocalMapper(controlador.ultimaConexion)
    }));

    this.datosCargados.emit(fechaControladores);
  }

  seleccionarControladorIoT(controlador: IControladorIoT): void {
    this.controladorIoTCargado.emit(controlador);
  }

  crearControladorIoT(datos: Partial<IControladorIoT>): void {
    const invernaderoId = this.contexto.obtenerInvernaderoId();
    console.log('ID del invernader en contexto:', invernaderoId);

    if (!invernaderoId) {
      console.error('No se puede crear el controlador IoT sin un invernadero seleccionado.');
      return;
    }

    const invernaderoIdNumerico = Number(invernaderoId);
    if (!Number.isFinite(invernaderoIdNumerico)) {
      console.error('El ID del invernadero seleccionado no es válido:', invernaderoId);
      return;
    }

    const datosPost: Partial<IControladorIoT> = {
      ...datos,
      invernaderoId: invernaderoIdNumerico
    };
    delete datosPost.id; // Eliminar el campo id si existe, ya que no debe enviarse al crear un nuevo controlador IoT
    console.log('post controlador IoT PAYLOAD:', datosPost);
    this.controladorIoTServicio.crear(datosPost).subscribe({
      next: (respuesta) => {
        console.log('✅ RESPUESTA POST:', respuesta);
        this.contexto.cargarControladoresIoT(invernaderoId);
      },
      error: (error) => {
        console.error('❌ ERROR POST:', error);
      }
    });
  }

  actualizarControladorIoT(id: string, datos: Partial<IControladorIoT>): void {
    id = this.contexto.obtenerControladorIoTId() || id;
    console.log('ID del controlador IoT a actualizar:', id);
    if (!id) {
      console.error('No se puede actualizar el controlador IoT sin un ID.');
      return;
    }
    this.controladorIoTServicio.actualizar(id, datos).subscribe({
      next: (controladorIoT) => {
        console.log('✅ Controlador IoT actualizado:', controladorIoT);
        const invernaderoId = this.contexto.obtenerInvernaderoId();
        if (invernaderoId) {
          this.contexto.cargarControladoresIoT(invernaderoId);
        }
      },
      error: (error) => {
        console.error('❌ Error al actualizar el controlador IoT:', error);
      },
    });
  }
}
