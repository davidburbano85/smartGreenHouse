import { ChangeDetectionStrategy, Component, effect, inject, input, output, untracked } from '@angular/core';
import { InstrumentoService } from '../../../servicios/api/instrumento.service';
import { instrumentoTablaMapper } from '../../../publico/utils/instrumento-tabla-mapper';
import { IInstrumento } from '../../../publico/interfaces/apiInterfaces/IInstrumento';
import { IEventoFormularioFeatures } from '../../../publico/interfaces/IUsuarioRespuesta';
import { InvernaderoYControlService } from '../../../servicios/estados/invernaderoYControl.service';
import { ITipoInstrumento } from '../../../publico/interfaces/apiInterfaces/ITipoInstrumento';
import { TipoInstrumentoService } from '../../../servicios/api/tipoInstrumento......service';

@Component({
  selector: 'app-instrumento-component',
  standalone: true,
  imports: [],
  templateUrl: './instrumento-component.html',
  styleUrl: './instrumento-component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush

})
export class InstrumentoComponent {

  private instrumentoServicio = inject(InstrumentoService);
  private tipoInstrumentoServicio = inject(TipoInstrumentoService);
  context = inject(InvernaderoYControlService);//el context sirve para acceder a los servicios de invernadero y
  // controlador desde cualquier lugar del componente se le llama context 
  // //porque es un contexto global que se puede inyectar en cualquier lugar del componente
  cargarLista = input(false);//esta señal sirve para indicar si se debe cargar la lista de instrumentos o no. 
  //se usa cuando se quiere cargar la lista de instrumentos desde otro componente.

  instrumentos: IInstrumento[] = [];//instrumentos es una señal que contiene la lista de 
  //instrumentos que se van a mostrar en la tabla. IINstrumento[]=[] es un array de instrumentos que se inicializa vacío.
  instrumentoSeleccionado: IInstrumento | null = null;//instrumentoSeleccionado es una señal que contiene el instrumento 
  //que se va a mostrar en el formulario.

  datosCargados = output<object[]>();//datosCargados es un output que emite la lista de instrumentos que se van a mostrar en la tabla.
  instrumentoCargado = output<IInstrumento[]>();
  enviarFeature = output<IEventoFormularioFeatures>();
  tiposinstrumentos = input<ITipoInstrumento[]>([]);
  tipoInstrumentosCargados = output<ITipoInstrumento[]>();
  recargarInstrumentosEffect=effect(() => {// Efecto para recargar instrumentos cuando se selecciona un invernadero
    //effect es una función que permite ejecutar un bloque de código
    //  cada vez que cambian las señales que se utilizan dentro de él. En este caso,
    //  se utiliza para recargar la lista de instrumentos cuando cambia el invernadero seleccionado.
    const invernaderoId = this.context.invernaderoIdActual();
    //invernaderoIdActual es una señal que contiene el id del invernadero seleccionado.
    untracked(() => {//untracked es una función que permite ejecutar un bloque de código sin que se 
      //registre como una dependencia del efecto. esto sirve para evitar que el efecto se 
      // ejecute cuando cambian otras señales que no son relevantes para la lógica del efecto.
      if (!invernaderoId) {//si no hay un invernadero seleccionado, se limpia la lista de instrumentos y se emiten eventos vacíos.
        this.instrumentos = [];//se limpia la lista de instrumentos para que no se muestre ningún instrumento en la tabla.
        this.datosCargados.emit([]);
        this.instrumentoCargado.emit([]);//tambien se emite un evento vacío para que el componente que escucha este evento sepa que no hay instrumentos cargados.
        return;//si no hay un invernadero seleccionado, se termina la ejecución del efecto.
      }
      this.obtenerInstrumentos();//si hay un invernadero seleccionado, se llama a la función obtenerInstrumentos
      //para cargar la lista de instrumentos del invernadero seleccionado.
    });
  });

  ngOnInit(): void {
    this.obtenerTiposInstrumentos();

  }
  obtenerInstrumentos(): void {
    const invernaderoId = this.context.obtenerInvernaderoId();
    if (!invernaderoId) {
      console.error('No se puede obtener instrumentos: no hay un invernadero seleccionado.');

      return;
    }
    console.log('solicitando instrumentos del invernadero con ID:', invernaderoId);
    this.instrumentoServicio.obtenerPorInvernadero(invernaderoId).subscribe({
      next: (instrumentos) => {
        console.log('instrumentos recibidos:', instrumentos);
        this.cargarInstrumentos(instrumentos);
      },
      error: (error) => {
        console.error('Error al obtener instrumentos:', error);
        this.instrumentos = [];
        this.datosCargados.emit([]);
        this.instrumentoCargado.emit([]);
      }
    });
  }

  cargarInstrumentos(instrumentos: IInstrumento[]): void {
    //esta función se encarga de cargar la lista de instrumentos en la señal instrumentos y emitir los eventos correspondientes.
    //recibe como parámetro un array de instrumentos y lo asigna a la señal instrumentos.
    //  Luego, mapea cada instrumento a un objeto que contiene solo los datos necesarios para 
    // mostrar en la tabla y emite el evento datosCargados con la lista de objetos mapeados. Finalmente, emite el evento 
    // instrumentoCargado con la lista completa de instrumentos.

    this.instrumentos = instrumentos;
    const instrumentosTabla = instrumentos.map(instrumentoTablaMapper);
    this.datosCargados.emit(instrumentosTabla);
    this.instrumentoCargado.emit(instrumentos);
    console.log('instrumentos en cargar: ', instrumentos);

  }

  crearInstrumento(datos: Partial<IInstrumento>): void {
    
    const token= this.context.obtenerTokenControladorIoT();
    console.log("token recuperado en instrumentos: ", token);
    
    if (!token) {
      console.error('No se puede crear el instrumento: no hay un token de controlador disponible.');
      return;
    }
    if (!datos.tipoInstrumentoId || !datos.referencia || !datos.estado) {
      console.error('No se puede crear el instrumento: faltan datos obligatorios.');
      return;
    }

    const datosPost= {
      
      tipoInstrumentoId: Number(datos.tipoInstrumentoId),
      estado: datos.estado === 'bueno' ? 'bueno' : 'malo',
      referencia: datos.referencia ?? '',
    };
    console.log('Datos a enviar para crear instrumento:', datosPost);
    console.log("token controlador: ", token);
    
    this.instrumentoServicio.crearConTokenControlador (datosPost, token).subscribe({
      next: (instrumento) => {
        console.log('Instrumento creado:', instrumento);
        this.obtenerInstrumentos(); // Actualizar la lista de instrumentos después de crear uno nuevo
      },
      error: (error) => {
        console.error('Error al crear instrumento:', error);
      }
    });
  }

  obtenerTiposInstrumentos(): void {
    this.tipoInstrumentoServicio.obtenerTodos().subscribe({
      next: (tiposInstrumentos) => {
        console.log('Tipos de instrumentos recibidos:', tiposInstrumentos);
        this.tipoInstrumentosCargados.emit(tiposInstrumentos);
      },
      error: (error) => {
        console.error('Error al obtener tipos de instrumentos:', error);
      }
    });
  }

  actualizarInstrumento(id: string, datos: Partial<IInstrumento>): void {

    if (!id) {
      console.error('No se puede actualizar el instrumento sin un ID.');
      return;
    }
    const datosPost={
      tipoInstrumentoId: Number(datos.tipoInstrumentoId),
      estado: datos.estado?.toUpperCase(),
      referencia: datos.referencia,
      activo: datos.activo 
    };
    console.log('Datos a enviar para actualizar instrumento:', datosPost);
    this.instrumentoServicio.actualizar(id, datosPost).subscribe({
      next: (instrumento) => {
        console.log('Instrumento actualizado:', instrumento);
        this.obtenerInstrumentos(); // Actualizar la lista de instrumentos después de actualizar uno
      },
      error: (error) => {
        console.error('Error al actualizar instrumento:', error);
      }
    });
  }



}
