import { ModoFormularioFeatures } from './../../../publico/componentes/formulario-component/formulario-component';
import { ChangeDetectionStrategy, Component, inject, output, signal, viewChild, ViewChild } from "@angular/core";
import { EncabezadoComponent } from "../../componentesPrivados/encabezado-component/encabezado-component";
import { RouterOutlet } from "@angular/router";
import { CargaService } from "../../../servicios/estados/carga.service";
import { SpinnerComponent } from "../../../publico/componentes/spinner-component/spinner-component";

import { BarraComponent } from "../../../publico/componentes/barra-component/barra-component";
import { DesplegableItem } from "../../../publico/interfaces/IDesplegableItem";
import { UsuarioComponent } from "../../features/usuario-component/usuario-component";
import { TablasComponent } from "../../../publico/componentes/tablas-component/tablas-component";
import { InvernaderoComponent } from "../../features/invernadero-component/invernadero-component";
import { ControladorIoTComponent } from "../../features/controlador-io-tcomponent/controlador-io-tcomponent";
import { TipoInstrumentoComponent } from "../../features/tipo-instrumento-component/tipo-instrumento-component";
import { InstrumentoComponent } from "../../features/instrumento-component/instrumento-component";
import { MedicionesComponent } from "../../features/mediciones-component/mediciones-component";
import { InteligenciaComponent } from "../../features/inteligencia-component/inteligencia-component";
import { SocketComponent } from '../../features/socket-component/socket-component';
import { FormularioComponent } from "../../../publico/componentes/formulario-component/formulario-component";
import { IEventoFormularioFeatures, OperacionCrud } from '../../../publico/interfaces/IUsuarioRespuesta';
import { IInvernadero } from '../../../publico/interfaces/apiInterfaces/IInvernadero';
import { IControladorIoT } from '../../../publico/interfaces/apiInterfaces/IControladorIoT';
import { InvernaderoYControlService } from '../../../servicios/estados/invernaderoYControl.service';
import { FooterComponent } from '../../../publico/componentes/footer-component/footer-component';
import { IInstrumento } from '../../../publico/interfaces/apiInterfaces/IInstrumento';
import { ITipoInstrumento } from '../../../publico/interfaces/apiInterfaces/ITipoInstrumento';
import { IMediciones } from '../../../publico/interfaces/apiInterfaces/IMediciones';

@Component({
  selector: 'app-layout-component',
  standalone: true,
  imports: [EncabezadoComponent, RouterOutlet, SpinnerComponent, BarraComponent,
    TipoInstrumentoComponent, UsuarioComponent,
    InteligenciaComponent, TablasComponent, InvernaderoComponent,
    ControladorIoTComponent, InstrumentoComponent, MedicionesComponent,
    SocketComponent, FormularioComponent, FooterComponent],
  templateUrl: './layout-component.html',
  styleUrl: './layout-component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class LayoutComponent {

  //contexto global
  contexto = inject(InvernaderoYControlService);//para guardar el invernadero y controlador IoT seleccionado
  invernadero = viewChild(InvernaderoComponent);// para acceder al componente de invernadero ES DECIR PARA PODER LLAMAR A SUS MÉTODOS
  //VIEWCHILD ES UN DECORADOR QUE PERMITE ACCEDER A UN COMPONENTE HIJO DESDE EL COMPONENTE PADRE.
  // // EN ESTE CASO, SE UTILIZA PARA ACCEDER AL COMPONENTE DE INVERNADERO Y PODER LLAMAR A SUS MÉTODOS DESDE EL COMPONENTE LAYOUT.
  controladorIoT = viewChild(ControladorIoTComponent);
  instrumento = viewChild(InstrumentoComponent);
  tipoInstrumento = viewChild(TipoInstrumentoComponent);
  mediciones = viewChild(MedicionesComponent);
  cargaService = inject(CargaService);//para mostrar el spinner de carga

  //componentes
  activarComponente = false;
  activarFeatures = false;




  @ViewChild(InteligenciaComponent)
  inteligencia!: InteligenciaComponent;




  //estados para mostrar las tablas de cada feature
  mostrarUsuarios = signal(false);
  mostrarInvernadero = signal(false);
  mostrarControladorIoT = signal(false);
  mostrarTipoInstrumentos = signal(false);
  mostrarInstrumentos = signal(false);
  mostrarMediciones = signal(false);
  //lista de tipos de instrumentos para el formulario de instrumentos
  tiposInstrumentos = signal<ITipoInstrumento[]>([]);
  instrumentos = signal<IInstrumento[]>([]);
  formulario = viewChild(FormularioComponent);
  referenciaInstrumento = signal(false);// conmuta para instrumentos y para tipoinstrumentos

  //estado para editar crear y eliminar datos de cada feature
  mostrarFormularioFeature = signal(false);
  modoFormularioFeature = signal<ModoFormularioFeatures | null>(null);
  datosFormularioFeature = signal<unknown | null>(null);
  operacionFormularioFeature = signal<OperacionCrud>('crear');

  //selectores para seleccionar invernadero y controlador IoT
  mostrarSelectorInvernadero = signal(false);
  mostrarSelectorControladorIoT = signal(false);
  mostrarSelectorInstrumento = signal(false);
  mostrarSelectorTipoInstrumento = signal(false);
  mostrarSelectorMediciones = signal(false);


  datosTabla = signal<object[]>([]);


  ngOnInit(): void {

    const usuarioId = localStorage.getItem('userId');



    if (!usuarioId) {
      console.error('❌ No existe userId en LocalStorage');
      return;
    }

    console.log('👤 USUARIO ACTUAL:', usuarioId);

    this.contexto.cargarInvernaderos();
    this.contexto.cargarControladoresIoT(this.contexto.obtenerInvernaderoId() || '');

  }

  // features
  abrirFeatures(): void {
    this.activarFeatures = !this.activarFeatures;
  }
  // inteligencia
  abrirInteligencia(): void {
    this.activarComponente = !this.activarComponente;

    this.inteligencia.cargarInteligencia();

  }


  recibirDatos(datos: object[]): void {
    console.log('Layout recibe:', datos);
    this.datosTabla.set(datos);
  }

  accionSeleccionada(item: DesplegableItem): void {

    this.mostrarUsuarios.set(false);
    this.mostrarInvernadero.set(false);
    this.mostrarControladorIoT.set(false);
    this.mostrarTipoInstrumentos.set(false);
    this.mostrarInstrumentos.set(false);
    this.mostrarMediciones.set(false);
    this.mostrarFormularioFeature.set(false);

    this.mostrarSelectorInvernadero.set(false);
    this.mostrarSelectorControladorIoT.set(false);




    switch (item.id) {

      case 'mostrarUsuarios':
        this.mostrarUsuarios.set(true);
        break;

      case 'mostrarInvernaderos':
        this.mostrarInvernadero.set(true);
        break;
      case 'mostrarControladorIot':
        this.mostrarControladorIoT.set(true);
        break;
      case 'mostrarTipoInstrumentos':
        this.mostrarTipoInstrumentos.set(true);
        break;
      case 'mostrarInstrumentos':
        this.mostrarInstrumentos.set(true);
        break;
      case 'mostrarMediciones':
        this.mostrarMediciones.set(true);
        break;
      default:
        this.accionFormularioFeatures(item);
        break;

    }

  }



  recibirFormularioFeature(evento: IEventoFormularioFeatures): void {

    console.log('FORMULARIO:', evento);

    switch (evento.modo) {

      case 'invernadero': {

        const datosInv = evento.datos as Partial<IInvernadero>;
        switch (evento.operacion) {

          case 'crear':
            this.invernadero()?.crearInvernadero(datosInv);
            break;

          case 'actualizar':
            const invernaderoId = this.contexto.obtenerInvernaderoId();
            if (!invernaderoId) {
              console.error('🔴 No se encontró el ID del invernadero');
              return;
            }

            this.invernadero()?.actualizarInvernadero(invernaderoId, datosInv);
            break;

          case 'eliminar':
            console.log('Eliminar invernadero:', datosInv.id);
        }
        this.mostrarFormularioFeature.set(false);
        break;

      }

      case 'controlador-io-t': {
        const datosIot = evento.datos as Partial<IControladorIoT>;
        switch (evento.operacion) {

          case 'crear':
            console.log('🟢 CREANDO CONTROLADOR, DATOS:', datosIot);
            this.controladorIoT()?.crearControladorIoT(datosIot);
            console.log('este es recibirformulario controlador');

            break;

          case 'actualizar':
            const controladorId = this.contexto.obtenerControladorIoTId();

            if (!controladorId) {
              console.error('🔴 No se encontró el ID del controlador IoT');
              return;
            }

            this.controladorIoT()?.actualizarControladorIoT(controladorId, datosIot);
            break;
          case 'eliminar':
            console.log('Eliminar falta implementar', datosIot.id);


        }
        this.mostrarFormularioFeature.set(false);
        this.cerrarVistas();
        break;
      }

      case 'instrumento': {
        const datosInstrumento = evento.datos as Partial<IInstrumento>;
        switch (evento.operacion) {
          case 'crear':
            console.log('🟢 CREANDO INSTRUMENTO, DATOS:', datosInstrumento);
            this.instrumento()?.crearInstrumento(datosInstrumento);
            break;
          case 'actualizar':
            const instrumentoId = datosInstrumento.id?.toString();
            if (!instrumentoId) {
              console.error('🔴 No se encontró el ID del instrumento');
              return;
            }
            console.log('🟢 ACTUALIZANDO INSTRUMENTO, DATOS:', datosInstrumento);
            this.instrumento()?.actualizarInstrumento(datosInstrumento.id?.toString() || '', datosInstrumento);
            break;
          case 'eliminar':
            console.log('🟢 ELIMINANDO INSTRUMENTO, DATOS:', datosInstrumento);
            break;
        }
        this.mostrarFormularioFeature.set(false);
        this.cerrarVistas();
        break;
      }
      case 'tipo-instrumento': {

        const datosTipoInstrumento = evento.datos as Partial<ITipoInstrumento>;
        switch (evento.operacion) {
          case 'crear':
            console.log('🟢 CREANDO TIPO DE INSTRUMENTO, DATOS:', datosTipoInstrumento);
            this.tipoInstrumento()?.crearTipoInstrumento(datosTipoInstrumento);
            break;
          case 'actualizar':
            const tipoInstrumentoId = datosTipoInstrumento.id?.toString();
            if (!tipoInstrumentoId) {
              console.error('🔴 No se encontró el ID del tipo de instrumento');
              return;
            }
            console.log('🟢 ACTUALIZANDO TIPO DE INSTRUMENTO, DATOS:', datosTipoInstrumento);
            this.tipoInstrumento()?.actualizarTipoInstrumento(tipoInstrumentoId || '', datosTipoInstrumento);
            break;
          case 'eliminar':
            console.log('🟢 ELIMINANDO TIPO DE INSTRUMENTO, DATOS:', datosTipoInstrumento);
            break;
        }
        this.mostrarFormularioFeature.set(false);
        this.cerrarVistas();
        break;
      }

      default:
        console.warn('Feature no reconocido:', evento.modo);
    }
  }

  accionFormularioFeatures(item: DesplegableItem): void {

    this.mostrarUsuarios.set(false);
    this.mostrarInvernadero.set(false);
    this.mostrarControladorIoT.set(false);
    this.mostrarTipoInstrumentos.set(false);
    this.mostrarInstrumentos.set(false);

    switch (item.id) {

      case 'ModuloInvernadero':
        this.modoFormularioFeature.set('invernadero');
        this.operacionFormularioFeature.set('crear');
        this.datosFormularioFeature.set(null);
        this.mostrarFormularioFeature.set(true);
        break;

      case 'actualizarInvernadero':
        // this.mostrarInvernadero.set(true);
        this.operacionFormularioFeature.set('actualizar');
        this.modoFormularioFeature.set('invernadero');
        this.datosFormularioFeature.set(null);//limpiamos los datos del formularioanterior
        this.mostrarSelectorInvernadero.set(true);
        this.mostrarFormularioFeature.set(true);
        // this.invernadero()?.cargarInvernadero();
        break;

      case 'crearControladorIot':
        this.modoFormularioFeature.set('controlador-io-t');
        this.operacionFormularioFeature.set('crear');
        this.datosFormularioFeature.set(null);
        this.mostrarFormularioFeature.set(true);

        console.log('este este  crearcontrolador de accionFormularioFeatures');
        break;
      case 'actualizarControladorIot':
        this.operacionFormularioFeature.set('actualizar');
        this.modoFormularioFeature.set('controlador-io-t');
        this.datosFormularioFeature.set(null);
        this.mostrarSelectorControladorIoT.set(true);
        this.mostrarFormularioFeature.set(true);
        break;


      case 'crearInstrumento':
        this.modoFormularioFeature.set('instrumento');
        this.operacionFormularioFeature.set('crear');
        this.datosFormularioFeature.set(null);
        this.mostrarFormularioFeature.set(true);
        break;

      case 'actualizarInstrumento':
        this.operacionFormularioFeature.set('actualizar');
        this.modoFormularioFeature.set('instrumento');
        this.datosFormularioFeature.set(null);
        this.mostrarSelectorInstrumento.set(true);
        this.mostrarFormularioFeature.set(true);
        break;

      case 'crearTipoInstrumento':
        this.modoFormularioFeature.set('tipo-instrumento');
        this.operacionFormularioFeature.set('crear');
        this.datosFormularioFeature.set(null);
        this.mostrarFormularioFeature.set(true);
        break;
      case 'actualizarTipoInstrumento':
        this.operacionFormularioFeature.set('actualizar');
        this.modoFormularioFeature.set('tipo-instrumento');
        this.datosFormularioFeature.set(null);
        this.mostrarSelectorTipoInstrumento.set(true);
        this.mostrarFormularioFeature.set(true);
        break;

      default:
        console.warn('Formulario Feature no reconocido:', item);
        break;


    }
  }

  //invernadero sleccionado pra editar
  recibirInvernadero(invernadero: IInvernadero): void {

    console.log('🚀 LAYOUT RECIBIÓ:', invernadero);

    this.datosFormularioFeature.set(invernadero);

    this.modoFormularioFeature.set('invernadero');
    this.operacionFormularioFeature.set('actualizar');

    this.mostrarSelectorInvernadero.set(false);
  }
  //controlador IoT seleccionado para editar
  recibirControladorIoT(controlador: IControladorIoT): void {
    console.log('🚀 LAYOUT RECIBIÓ:', controlador);

    this.datosFormularioFeature.set(controlador);
    this.modoFormularioFeature.set('controlador-io-t');
    this.operacionFormularioFeature.set('actualizar');
    this.mostrarSelectorControladorIoT.set(false);
    console.log('este es recibirControlador');

  }
  recibirInstrumento(instrumento: IInstrumento[]): void {
    console.log('🚀 LAYOUT RECIBIÓ INSTRUMENTO:', instrumento);
    this.datosFormularioFeature.set(instrumento);
    this.modoFormularioFeature.set('instrumento');
    this.operacionFormularioFeature.set('actualizar');
    this.mostrarSelectorInstrumento.set(false);
  }

  recibirTipoInstrumento(tipo: ITipoInstrumento[]): void {
    console.log('🚀 LAYOUT RECIBIÓ TIPO INSTRUMENTO:', tipo);
    this.datosFormularioFeature.set(tipo);
    this.modoFormularioFeature.set('tipo-instrumento');
    this.operacionFormularioFeature.set('actualizar');
    this.mostrarSelectorTipoInstrumento.set(false);
  }
  recibirMediciones(mediciones: IMediciones[]): void {
    console.log('🚀 LAYOUT RECIBIÓ MEDICIONES:', mediciones);
    this.datosFormularioFeature.set(mediciones);
    this.modoFormularioFeature.set('medicion');
    this.operacionFormularioFeature.set('actualizar');
    this.mostrarSelectorMediciones.set(false);
  }

  recibirListaTiposInstrumentos(tipos: ITipoInstrumento[]): void {
    console.log('🚀 LAYOUT RECIBIÓ LISTA DE TIPOS DE INSTRUMENTOS:', tipos);
    this.tiposInstrumentos.set(tipos);
  }

  recibirListaInstrumentos(instrumentos: IInstrumento[]): void {
    console.log('🚀 LAYOUT RECIBIÓ LISTA DE INSTRUMENTOS:', instrumentos);
    this.instrumentos.set(instrumentos);
  }

  seleccionarInvernadero(id: string): void {
    // El servicio se encarga de:
    // 1. Guardar el invernadero.
    // 2. Buscar su controlador.
    // 3. Guardar el controlador.
    // 4. Limpiar el controlador anterior si no existe.
    if (!id) {
      return;
    }

    this.contexto.seleccionarInvernadero(id);

    console.log('🌱 INVERNADERO ACTUAL:', this.contexto.obtenerInvernaderoId());

    console.log('🤖 CONTROLADOR ACTUAL:', this.contexto.obtenerControladorIoTId());
  }

  cambiarReferenciaInstrumento(valor: boolean): void {
    console.log('🔄 Cambiando referencia de instrumento a:', valor);
    this.referenciaInstrumento.set(valor);
  }

  private cerrarVistas(): void {
    this.mostrarUsuarios.set(false);
    this.mostrarInvernadero.set(false);
    this.mostrarControladorIoT.set(false);
    this.mostrarTipoInstrumentos.set(false);
    this.mostrarInstrumentos.set(false);
    this.mostrarMediciones.set(false);
    this.mostrarSelectorInvernadero.set(false);
    this.mostrarSelectorControladorIoT.set(false);
  }

}