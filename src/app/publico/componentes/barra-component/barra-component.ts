import { Component, inject, output } from '@angular/core';
import { MenuService } from '../../../servicios/serviciosComponentes/menu.service';
import { DesplegableItem } from '../../interfaces/IDesplegableItem';

@Component({
  selector: 'app-barra-component',
  imports: [],
  templateUrl: './barra-component.html',
  styleUrl: './barra-component.scss',
})
export class BarraComponent {
  private menuServicio = inject(MenuService);

  menuUsuarioPrivado = this.menuServicio.menuUsuarioPrivado();

  // Cargamos las acciones del usuario privado.
  //
  // Ejemplo:
  //
  // [
  //   {
  //     id:'mostrarUsuarios',
  //     nombre:'Mostrar Usuarios'
  //   }
  // ]
  botonesUsuario = this.menuServicio.menuUsuarioPrivado();


  seleccionarAccion = output<DesplegableItem>();

  seleccionar(item: DesplegableItem): void {

  console.log('Acción seleccionada:', item);

  this.seleccionarAccion.emit(item);

}




}
