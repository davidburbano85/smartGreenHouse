import { Component, inject, output } from '@angular/core';
import { ControladorIoTService } from '../../../servicios/api/controladorIoT.service';
import { fechaLocalMapper } from '../../../publico/utils/fecha-local-mapper';

@Component({
  selector: 'app-controlador-io-tcomponent',
  standalone: true,
  imports: [],
  templateUrl: './controlador-io-tcomponent.html',
  styleUrl: './controlador-io-tcomponent.scss',
})
export class ControladorIoTComponent {
private controladorIoTServicio = inject(ControladorIoTService);
datosCargados = output<object[]>();

  ngOnInit(): void {

    this.controladorIoTServicio.obtener().subscribe({
      next: (controladorIoT) => {
        const fecha=fechaLocalMapper(controladorIoT.createdAt);
        const fechaActualizacion=fechaLocalMapper(controladorIoT.updatedAt);
        controladorIoT.createdAt=fecha;
        controladorIoT.updatedAt=fechaActualizacion;
        this.datosCargados.emit([{
          ...controladorIoT,
          createdAt: fecha,
          updatedAt: fechaActualizacion
        }]);
        console.log('Controlador IoT obtenido:', controladorIoT);
      },
      error: (error) => {
        console.error('Error al obtener el controlador IoT:', error);
      }
    });
  }




}
