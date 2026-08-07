import { Component, effect, inject, output } from '@angular/core';
import { UsuarioActualService } from '../../../servicios/estados/usuario-actual.service';
import { fechaLocalMapper } from '../../../publico/utils/fecha-local-mapper';

@Component({
  selector: 'app-usuario-component',
  standalone: true,
  imports: [],
  templateUrl: './usuario-component.html',
  styleUrl: './usuario-component.scss',
})
export class UsuarioComponent {

  private usuarioActualServicio = inject(UsuarioActualService);

  usuarioActual = this.usuarioActualServicio.usuarioActual;

  datosCargados = output<object[]>();


  private enviarDatos = effect(() => {

    const usuario = this.usuarioActual();



    if (!usuario) {
      return;
    }
    const fecha = fechaLocalMapper(usuario.createdAt);
    const fechaActtualizacion = fechaLocalMapper(usuario.updatedAt);


   this.datosCargados.emit([{
  ...usuario,//los 3 puntos indican que se van a copiar todas las propiedades del objeto usuario
  createdAt: fecha,//y se va a reemplazar la propiedad createdAt por la fecha formateada
  updatedAt: fechaActtualizacion//y se va a reemplazar la propiedad updatedAt por la fecha formateada
}]);

    console.log('UsuarioComponent: datos cargados', usuario);

  });

}