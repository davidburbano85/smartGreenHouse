import { MenuService } from '../../../servicios/serviciosComponentes/menu.service';
import { DesplegableItem } from '../../../publico/interfaces/IDesplegableItem';
import { ChangeDetectionStrategy, Component, inject, output } from '@angular/core';
import { TemaService } from '../../../servicios/serviciosComponentes/tema.service';
import { Router } from '@angular/router';
import { DesplegableComponent } from '../../../publico/componentes/desplegable-component/desplegable-component';
import { AuthService } from '../../../servicios/autenticacion/AuthService.service';
import { UsuarioActualService } from '../../../servicios/estados/usuario-actual.service';
import { LoginComponent } from "../../../publico/componentes/login-component/login-component";

@Component({
  selector: 'app-encabezado-component',
  standalone: true,
  imports: [DesplegableComponent],
  templateUrl: './encabezado-component.html',
  styleUrl: './encabezado-component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush

})
export class EncabezadoComponent {
  private router = inject(Router);
  private auth = inject(AuthService);
  usuarioActualService = inject(UsuarioActualService);

  private menuService = inject(MenuService)
  menuUsuario: DesplegableItem[] = this.menuService.menuUsuario();
  // menuInvernadero: DesplegableItem[] = this.menuService.menuInvernadero();


  //modo oscuro
  private temaService = inject(TemaService);
  cambiarTema() {
    this.temaService.cambiarTema();
  }

  // ejecutarInvernadero(item: DesplegableItem) {


  // }

  ejecutarAccion(item: DesplegableItem) {
    console.log('CLICK', item);
    switch (item.id) {
      case 'iniciarSesion':
        this.auth.cerrarSesion();
        this.router.navigate(['/login']);


        break;
      case 'cerrarSesion':
        // Lógica para cerrar sesión
        this.auth.cerrarSesion();
        this.router.navigate(['/login']);


        break;
      case 'registrarUsuario':
        // Lógica para ver el perfil
        this.auth.cerrarSesion();
        this.router.navigate(['/sign']);
        break;

      case 'actualizarDatos':
        // Lógica para actualizar el perfil
        if (!this.usuarioActualService.usuarioActual()) {
          console.error('❌ No hay usuario actual cargado para actualizar datos');
          
          return;
        } else {
          this.router.navigate(['/updated']);
        }
        break;

    }



  }
}
