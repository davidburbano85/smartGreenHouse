import { Component, inject, signal } from '@angular/core';
import { InteligenciaService } from '../../../servicios/api/inteligencia.service';
import { Resultado } from '../../../publico/interfaces/apiInterfaces/IInteligencia';
import { SpinnerComponent } from '../../../publico/componentes/spinner-component/spinner-component';
import { InvernaderoYControlService } from '../../../servicios/estados/invernaderoYControl.service';

@Component({
  selector: 'app-inteligencia-component',
  standalone: true,
  imports: [SpinnerComponent],
  templateUrl: './inteligencia-component.html',
  styleUrl: './inteligencia-component.scss',
})
export class InteligenciaComponent {

  private inteligenciaServicio = inject(InteligenciaService);
  private contexto = inject(InvernaderoYControlService);

  resultado = signal<Resultado | null>(null);
  cargando = signal(false);

  cargarInteligencia(): void {

    const invernaderoId = this.contexto.obtenerInvernaderoId();

    if (!invernaderoId) {
      console.error('❌ No hay invernadero seleccionado');
      return;
    }

    this.cargando.set(true);

    this.inteligenciaServicio
      .ejecutar(invernaderoId)
      .subscribe({
        next: (resultado) => {
          this.resultado.set(resultado);
          this.cargando.set(false);
        },

        error: (error) => {
          console.error('❌ STATUS:', error.status);
          console.error('❌ ERROR:', error.error);
          this.cargando.set(false);
        }
      });
  }
}
