import { Component, inject } from '@angular/core';
import { FormularioComponent } from '../../../publico/componentes/formulario-component/formulario-component';
import { Router } from '@angular/router';
import { UsuarioService } from '../../../servicios/api/usuario.service';
import { UsuarioActualService } from '../../../servicios/estados/usuario-actual.service';
import { IEventoFormulario } from '../../../publico/interfaces/IUsuarioRespuesta';
import { CargaService } from '../../../servicios/estados/carga.service';
import { SpinnerComponent } from "../../../publico/componentes/spinner-component/spinner-component";

@Component({
  selector: 'app-updated-component',
  imports: [FormularioComponent, SpinnerComponent],
  templateUrl: './updated-component.html',
  styleUrl: './updated-component.scss',
})
export class UpdatedComponent {
  private router = inject(Router);
  private usuarioService = inject(UsuarioService);
  private usuarioActualService = inject(UsuarioActualService);
  usuarioActual = this.usuarioActualService.usuarioActual;

  cargaService = inject(CargaService);

  procesarFormulario(evento: IEventoFormulario): void {
    const usuarioActual = this.usuarioActualService.usuarioActual();
    console.log("usuario actual: ", usuarioActual);
    
    if (!usuarioActual) {
      console.error('❌ No hay usuario actual cargado');
      alert('No hay usuario actual cargado. Por favor, inicie sesión nuevamente.');
      return;
    }

    this.cargaService.mostrar();

    this.usuarioService.actualizar(usuarioActual.id, evento.datos).subscribe({
      next: (usuarioActualizado) => {
        this.usuarioActualService.cargarUsuario(usuarioActualizado);
        this.cargaService.ocultar();
        this.router.navigate(['/menu']);
      },
      error: (error) => {
        console.error('❌ Error al actualizar el usuario:', error.status, error.error);
        this.cargaService.ocultar();
        alert('Error al actualizar el usuario. Por favor, inténtelo de nuevo.');
      }
    });
  }






}
