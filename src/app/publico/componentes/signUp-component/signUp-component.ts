import { Component, inject } from '@angular/core';
import { AuthService } from '../../../servicios/autenticacion/AuthService.service';
import { Router } from '@angular/router';
import { UsuarioService } from '../../../servicios/api/usuario.service';
import { UsuarioActualService } from '../../../servicios/estados/usuario-actual.service';
import { IEventoFormulario } from '../../interfaces/IUsuarioRespuesta';
import { switchMap } from 'rxjs';
import { FormularioComponent } from '../formulario-component/formulario-component';
import { CargaService } from '../../../servicios/estados/carga.service';
import { SpinnerComponent } from "../spinner-component/spinner-component";

@Component({
  selector: 'app-signUp-component',
  standalone: true,
  imports: [FormularioComponent, SpinnerComponent],
  templateUrl:'./signUp-component.html',
  styleUrl: './signUp-component.scss',
})
export class SignUpComponent {
  private authService = inject(AuthService);
  private router = inject(Router);
  private usuarioService = inject(UsuarioService);
  private usuarioActualService = inject(UsuarioActualService);
  cargaService = inject(CargaService);



  procesarFormulario(evento: IEventoFormulario): void {
    this.registrarUsuario(evento.datos.email, evento.datos.password ?? '', evento.datos.nombre ?? '');
  }

  registrarUsuario(email: string | null, password: string, nombre: string): void {

    if (!email) {
      console.error('❌ El correo es obligatorio');
      return;
    }

    if (!password) {
      console.error('La contraseña es obligatoria');
      return;
    }
    if(!nombre){
      console.error('El nombre es obligatorio');
      return;
    }
    this.cargaService.mostrar();
    this.authService.signUp(email, password,nombre).pipe(
      switchMap(respuesta => {
        localStorage.setItem('accessToken', respuesta.accessToken);
        return this.usuarioService.obtenerPorId(respuesta.userId);
      })
    ).subscribe({
      next: (usuario) => {

        this.usuarioActualService.cargarUsuario(usuario);
        this.cargaService.ocultar();
        this.router.navigate(['/menu']);

      },
      error: (error) => {
        console.error('Error:', error.status, error.error);
        this.cargaService.ocultar();
      }
    }

    )

  }

}
