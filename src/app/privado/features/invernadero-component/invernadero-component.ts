import { Component, inject, output } from '@angular/core';
import { InvernaderoService } from '../../../servicios/api/invernadero.service';
import { fechaLocalMapper } from '../../../publico/utils/fecha-local-mapper';
import { IInvernadero } from '../../../publico/interfaces/apiInterfaces/IInvernadero';
import { IEventoFormularioFeatures } from '../../../publico/interfaces/IUsuarioRespuesta';
import { InvernaderoYControlService } from '../../../servicios/estados/invernaderoYControl.service';
@Component({
  selector: 'app-invernadero-component',
  standalone: true,
  imports: [],
  templateUrl: './invernadero-component.html',
  styleUrl: './invernadero-component.scss',

})
export class InvernaderoComponent {

  private invernaderoServicio = inject(InvernaderoService);
  private contexto = inject(InvernaderoYControlService);
  //ahora seleccionamos un invernadero de la lista de invernaderos

  datosCargados = output<object[]>();
  invernaderoCargado = output<IInvernadero>();
  enviarFeature = output<IEventoFormularioFeatures>();

  ngOnInit(): void {

    this.cargarInvernaderos();


  }

  crearInvernadero(datos: Partial<IInvernadero>): void {

    // console.log('🔥 ENTRÓ A crearInvernadero');
    // console.log('📦 DATOS:', datos);

    this.invernaderoServicio.crear(datos).subscribe({

      next: (respuesta) => {
        console.log('✅ RESPUESTA POST:', respuesta);
        this.contexto.cargarInvernaderos();
      },

      error: (error) => {
        console.error('❌ ERROR POST:', error);
      }

    });
  }
  actualizarInvernadero(id: string, datos: Partial<IInvernadero>): void {

    this.invernaderoServicio.actualizar(id, datos).subscribe({
      next: (invernadero) => {

        console.log('Invernadero actualizado:', invernadero);

        this.contexto.cargarInvernaderos();

      },

      error: (error) => {
        console.error('Error al actualizar el invernadero:', error);
      }

    });

  }
  cargarInvernadero(): void {

    const id = this.contexto.obtenerInvernaderoId();

    if (!id) {
      console.warn(' No hay un invernadero seleccionado');
      return;
    }

    this.invernaderoServicio.obtenerPorId(id).subscribe({
      next: (invernadero) => {
        if (!invernadero) {
          console.warn(' No se encontró el invernadero');
          return;
        }

        this.invernaderoCargado.emit(invernadero);

        const fecha = fechaLocalMapper(invernadero.createdAt);

        const fechaActualizacion = fechaLocalMapper(invernadero.updatedAt);

        this.datosCargados.emit([{
          ...invernadero,
          createdAt: fecha,
          updatedAt: fechaActualizacion
        }]);

        console.log(' INVERNADERO ACTUAL:', invernadero);
      },

      error: (error) => {
        console.error('❌ ERROR OBTENIENDO INVERNADERO:', error);
      }
    });
  }
  cargarInvernaderos(): void {
    const invernaderos = this.contexto.obtenerInvernaderos();

    if (!invernaderos.length) {
      console.warn('⚠️ No hay invernaderos cargados');
      return;
    }

    this.datosCargados.emit(invernaderos);
  }

}