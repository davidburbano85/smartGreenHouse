import { Component, inject, output } from '@angular/core';
import { MedicionService } from '../../../servicios/api/medicion.service';
import { fechaLocalMapper } from '../../../publico/utils/fecha-local-mapper';
import { IMediciones } from '../../../publico/interfaces/apiInterfaces/IMediciones';

@Component({
  selector: 'app-mediciones-component',
  imports: [],
  templateUrl: './mediciones-component.html',
  styleUrl: './mediciones-component.scss',
})
export class MedicionesComponent {
private medicionServicio = inject(MedicionService);
medicionesCargadas = output<IMediciones[]>();

  ngOnInit(): void {

    this.medicionServicio.obtenerTodos().subscribe({
      next: (mediciones) => {
        const fechasMApeadas = mediciones.map(medicion => ({
          ...medicion,
          fechaHora: fechaLocalMapper(medicion.fechaHora),
        }));



        this.medicionesCargadas.emit(fechasMApeadas);
      },
      error: (error) => {
        console.error('Error al obtener las mediciones:', error);
      }
    });
  }





}
