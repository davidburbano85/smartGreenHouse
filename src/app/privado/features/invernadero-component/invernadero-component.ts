import { Component, inject, output } from '@angular/core';
import { InvernaderoService } from '../../../servicios/api/invernadero.service';
import { fechaLocalMapper } from '../../../publico/utils/fecha-local-mapper';

@Component({
  selector: 'app-invernadero-component',
  imports: [],
  templateUrl: './invernadero-component.html',
  styleUrl: './invernadero-component.scss',
})
export class InvernaderoComponent {

  private invernaderoServicio = inject(InvernaderoService);
  datosCargados = output<object[]>();


  ngOnInit(): void {

    this.invernaderoServicio.obtener().subscribe({
      next: (invernadero) => {

        const fecha = fechaLocalMapper(invernadero.createdAt);
        const fechaActualizacion = fechaLocalMapper(invernadero.updatedAt);
        this.datosCargados.emit([{
          ...invernadero,
          createdAt: fecha,
          updatedAt: fechaActualizacion
        }]);
        console.log('Invernadero obtenido:', invernadero);

      },
      error: (error) => {
        console.error('Error al obtener el invernadero:', error);
      }

    });

    
  }





}


