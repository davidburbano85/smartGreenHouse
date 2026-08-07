import { ChangeDetectionStrategy, Component, inject, signal } from "@angular/core";
import { EncabezadoComponent } from "../../componentesPrivados/encabezado-component/encabezado-component";
import { RouterOutlet } from "@angular/router";
import { CargaService } from "../../../servicios/estados/carga.service";
import { SpinnerComponent } from "../../../publico/componentes/spinner-component/spinner-component";

import { BarraComponent } from "../../../publico/componentes/barra-component/barra-component";
import { DesplegableItem } from "../../../publico/interfaces/IDesplegableItem";
import { UsuarioComponent } from "../../features/usuario-component/usuario-component";
import { TablasComponent } from "../../../publico/componentes/tablas-component/tablas-component";
import { InvernaderoComponent } from "../../features/invernadero-component/invernadero-component";
import { ControladorIoTComponent } from "../../features/controlador-io-tcomponent/controlador-io-tcomponent";



@Component({
  selector: 'app-layout-component',
  standalone: true,
  imports: [EncabezadoComponent, RouterOutlet, SpinnerComponent, BarraComponent, UsuarioComponent, TablasComponent, InvernaderoComponent, ControladorIoTComponent],
  templateUrl: './layout-component.html',
  styleUrl: './layout-component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class LayoutComponent {
  mostrarUsuarios = signal(false);
  mostrarInvernadero = signal(false);
  mostrarControladorIoT = signal(false);

  datosTabla = signal<object[]>([]);
  cargaService = inject(CargaService);

  recibirDatos(datos: object[]): void {
    console.log('Layout recibe:', datos);
    this.datosTabla.set(datos);
  }

  accionSeleccionada(item: DesplegableItem): void {

    this.mostrarUsuarios.set(false);
    this.mostrarInvernadero.set(false);
    this.mostrarControladorIoT.set(false);

    switch (item.id) {

      case 'mostrarUsuarios':
        this.mostrarUsuarios.set(true);
        break;

      case 'mostrarInvernaderos':
        this.mostrarInvernadero.set(true);
        break;
      case 'mostrarControladorIot':
        this.mostrarControladorIoT.set(true);
        break;

    }

  }

  
}