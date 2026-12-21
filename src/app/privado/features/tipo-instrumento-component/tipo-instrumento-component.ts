import { ChangeDetectionStrategy, Component, inject, input, output } from '@angular/core';
import { TipoInstrumentoService } from '../../../servicios/api/tipoInstrumento......service';
import { fechaLocalMapper } from '../../../publico/utils/fecha-local-mapper';
import { ITipoInstrumento } from '../../../publico/interfaces/apiInterfaces/ITipoInstrumento';
import { IEventoFormularioFeatures } from '../../../publico/interfaces/IUsuarioRespuesta';


@Component({
  selector: 'app-tipo-instrumento-component',
  standalone: true,
  imports: [],
  templateUrl: './tipo-instrumento-component.html',
  styleUrl: './tipo-instrumento-component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class TipoInstrumentoComponent {
private tipoInstrumentoServicio = inject(TipoInstrumentoService);
cargarLista=input(false);
tipoInstrumentoSeleccionado: ITipoInstrumento | null = null;
datosCargados = output<object[]>();
tipoInstrumentoCargado = output<ITipoInstrumento[]>();
enviarFeature = output<IEventoFormularioFeatures>();
tiposInstrumentos: ITipoInstrumento[] = [];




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

  obtenerTiposInstrumentos(): void {
    this.tipoInstrumentoServicio.obtenerTodos().subscribe({
      next: (tiposInstrumentos) => {
        console.log("tipos de instrumentos recibidos: ", tiposInstrumentos);
        
        this.cargarTipoInstrumento(tiposInstrumentos);
      },
      error: (error) => {
        console.error('Error al obtener los tipos de instrumentos:', error);
      } 
    });

  }

  cargarTipoInstrumento(tipoInstrumento: ITipoInstrumento[]): void {

    this.tiposInstrumentos=tipoInstrumento;
    const tipoInstrumentoTabla=tipoInstrumento.map(tipo => ({
      ...tipo,
      createdAt: fechaLocalMapper(tipo.createdAt),
      updatedAt: fechaLocalMapper(tipo.updatedAt)
    }));
    this.tipoInstrumentoCargado.emit(tipoInstrumento);
    this.datosCargados.emit(tipoInstrumentoTabla);
    console.log("tiposInstrumentos a cargar: ", tipoInstrumento);
    
  }

  crearTipoInstrumento(datos: Partial<ITipoInstrumento>): void {
    if (!datos.nombre || !datos.descripcion || !datos.unidadMedida || !datos.activo ) {
      console.error('No se puede crear el tipo de instrumento: faltan datos obligatorios.');
      return;
    }

    const datosPost = {
      nombre: datos.nombre ?? '',
      descripcion: datos.descripcion ?? '',
      unidadMedida: datos.unidadMedida ?? '',
      activo: datos.activo ?? true
    };
    console.log('Datos a enviar para crear tipo de instrumento:', datosPost);

    this.tipoInstrumentoServicio.crear(datosPost).subscribe({
      next: (tipoInstrumento) => {
        console.log('Tipo de instrumento creado:', tipoInstrumento);
        this.obtenerTiposInstrumentos(); // Actualizar la lista de tipos de instrumentos después de crear uno nuevo
      },
      error: (error) => {
        console.error('Error al crear tipo de instrumento:', error);
      }
    });
  }

  actualizarTipoInstrumento(id: string, datos: Partial<ITipoInstrumento>): void {
    if (!id) {
      console.error('No se puede actualizar el tipo de instrumento sin un ID.');
      return;
    }

    const datosPost = {
      nombre: datos.nombre ?? '',
      descripcion: datos.descripcion ?? '',
      unidadMedida: datos.unidadMedida ?? '',
      activo: datos.activo ?? true
    };
    console.log('Datos a enviar para actualizar tipo de instrumento:', datosPost);

    this.tipoInstrumentoServicio.actualizar(id, datosPost).subscribe({
      next: (tipoInstrumento) => {
        console.log('Tipo de instrumento actualizado:', tipoInstrumento);
        this.obtenerTiposInstrumentos(); // Actualizar la lista de tipos de instrumentos después de actualizar uno
      },
      error: (error) => {
        console.error('Error al actualizar tipo de instrumento:', error);
      }
    });
  }



}
