import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { FormularioComponent } from '../formulario-component/formulario-component';
import { IEventoFormulario } from '../../interfaces/IUsuarioRespuesta';
import { AuthService } from '../../../servicios/autenticacion/AuthService.service';
import { Router } from '@angular/router';
import { UsuarioService } from '../../../servicios/api/usuario.service';
import { UsuarioActualService } from '../../../servicios/estados/usuario-actual.service';
import { switchMap } from 'rxjs/internal/operators/switchMap';
import { CargaService } from '../../../servicios/estados/carga.service';
import { SpinnerComponent } from "../spinner-component/spinner-component";

@Component({
  selector: 'app-login-component',
  standalone: true,
  imports: [
    FormularioComponent,
    SpinnerComponent
  ],
  templateUrl: './login-component.html',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class LoginComponent {

  private authService = inject(AuthService);
  private router = inject(Router);
  private usuarioService = inject(UsuarioService);
  private usuarioActualService = inject(UsuarioActualService);
  cargaService = inject(CargaService);



  procesarFormulario(evento: IEventoFormulario): void {

    this.iniciarSesion(evento.datos.email, evento.datos.password ?? '');
  }

  private iniciarSesion(email: string | null, password: string): void {
    if (!email) {
      console.error('❌ El correo es obligatorio');
      return;
    }
    this.cargaService.mostrar();
    this.authService.login(email, password).pipe(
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
        console.error('❌ Error:', error.status, error.error);
        this.cargaService.ocultar();

      }
    });
  }
// probarLoginIa(): void {

//   console.log('🚀 Probando conexión con Render...');

//   const accessToken = localStorage.getItem('accessToken');

//   if (!accessToken) {
//     console.error('❌ No existe accessToken en localStorage');
//     return;
//   }

//   fetch('https://iainvernadero.onrender.com/ejecutar', {
//     method: 'POST',
//     headers: {
//       Authorization: `Bearer ${accessToken}`,
//       'Content-Type': 'application/json'
//     }
//   })
//     .then(async respuesta => {

//       const datos = await respuesta.json();

//       if (!respuesta.ok) {
//         throw new Error(
//           `HTTP ${respuesta.status}: ${JSON.stringify(datos)}`
//         );
//       }

//       return datos;
//     })
//     .then(respuesta => {
//       console.log('✅ RESPUESTA RENDER:', respuesta);
//     })
//     .catch(error => {
//       console.error('❌ ERROR RENDER:', error);
//     });
// }


}

