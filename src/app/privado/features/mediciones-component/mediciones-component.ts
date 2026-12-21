import { Component, effect, inject, output, signal, untracked } from '@angular/core';
import { MedicionService } from '../../../servicios/api/medicion.service';
import { fechaLocalMapper } from '../../../publico/utils/fecha-local-mapper';
import { IMediciones } from '../../../publico/interfaces/apiInterfaces/IMediciones';
import { InvernaderoYControlService } from '../../../servicios/estados/invernaderoYControl.service';

@Component({
  selector: 'app-mediciones-component',
  imports: [],
  templateUrl: './mediciones-component.html',
  styleUrl: './mediciones-component.scss',
})
export class MedicionesComponent {
  private medicionServicio = inject(MedicionService);
  private context = inject(InvernaderoYControlService);

  medicionesCargadas = output<IMediciones[]>();

  private tokenActual=signal<string | null>(this.context.obtenerTokenControladorIoT());

  private escucharTokenActualEffect=effect(() => {
    const token =this.tokenActual();
    untracked(() => {
      if (!token) {
        console.error('No se puede cargar las mediciones sin un token de controlador IoT.');
        this.medicionesCargadas.emit([]);
        return;
      }
      this.cargarMedicionesToken(token);
    });
  
   });
 
    
  

  ngOnInit(): void {
    this.actualizarToken();
  }

  actualizarToken(): void {
    const token = this.context.obtenerTokenControladorIoT();
    this.tokenActual.set(token);
  }

  cargarMedicionesToken(token: string): void {
    this.medicionServicio.obtenerPorToken<IMediciones[]>(token).subscribe({
      next: (mediciones: IMediciones[]) => {
        const fechaMediciones = mediciones.map(medicion => ({
          ...medicion,
          fechaHora: fechaLocalMapper(medicion.fechaHora)
        }));
        this.medicionesCargadas.emit(fechaMediciones);
      },
      error: (error) => {
        console.error('Error cargando mediciones:', error);
        this.medicionesCargadas.emit([]);
      }
    });
  }
}
    








