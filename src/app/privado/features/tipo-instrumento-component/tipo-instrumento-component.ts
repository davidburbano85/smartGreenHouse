import { Component, inject, output } from '@angular/core';
import { TipoInstrumentoService } from '../../../servicios/api/tipoInstrumento......service';
import { fechaLocalMapper } from '../../../publico/utils/fecha-local-mapper';
import { ITipoInstrumento } from '../../../publico/interfaces/apiInterfaces/ITipoInstrumento';


@Component({
  selector: 'app-tipo-instrumento-component',
  imports: [],
  templateUrl: './tipo-instrumento-component.html',
  styleUrl: './tipo-instrumento-component.scss',
})
export class TipoInstrumentoComponent {
private tipoInstrumentoServicio = inject(TipoInstrumentoService);
tipoInstrumentoCargado = output<ITipoInstrumento[]>();

  ngOnInit(): void {

    this.tipoInstrumentoServicio.obtenerTodos().subscribe({
      next: (tipoInstrumento) => {
        this.tipoInstrumentoCargado.emit(tipoInstrumento);
        console.log('Tipo de Instrumento obtenido:', tipoInstrumento);

       
        this.tipoInstrumentoCargado.emit(tipoInstrumento);
        console.log('Tipo de Instrumento obtenido:', tipoInstrumento);
      },
      error: (error) => {
        console.error('Error al obtener el tipo de instrumento:', error);
      }
    });
  } 




}
