import { Component, inject, output } from '@angular/core';
import { MenuService } from '../../../servicios/serviciosComponentes/menu.service';
import { DesplegableItem } from '../../interfaces/IDesplegableItem';
import { LoginComponent } from "../login-component/login-component";

@Component({
  selector: 'app-barra-component',
  imports: [],
  templateUrl: './barra-component.html',
  styleUrl: './barra-component.scss',
})
export class BarraComponent {
  private menuServicio = inject(MenuService);
  activarInvernadero=false;
  activarIoT=false;
  activarInstrumentos=false;
  activarTipoInsmto=false;
  activarDatos=false;
  cambiarReferencia = output<boolean>();//para cambiar la referencia de instrumento en el formulario 
  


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
  botonesFeaturesInvernadero = this.menuServicio.menuFeaturesInvernadero();
  botonesFeaturesControladorIoT=this.menuServicio.menuFeaturesControladorIoT();
  botonesFeaturesInstrumento=this.menuServicio.menuFeaturesIntrumentos();
  botonesFeaturesTipoInstr=this.menuServicio.menuFeaturesTipoInstrumento();



  seleccionarAccion = output<DesplegableItem>();

  seleccionar(item: DesplegableItem): void {

    console.log('Acción seleccionada:', item);
    if(item.id==='crearInstrumento'){
      this.cambiarReferencia.emit(true);
    }
    if(item.id==='actualizarInstrumento'){
      this.cambiarReferencia.emit(false);
    }
    if(item.id==='crearTipoInstrumento'){
      this.cambiarReferencia.emit(true);
    }
    if(item.id==='actualizarTipoInstrumento'){
      this.cambiarReferencia.emit(false);
    }

    this.seleccionarAccion.emit(item);

  }




}
