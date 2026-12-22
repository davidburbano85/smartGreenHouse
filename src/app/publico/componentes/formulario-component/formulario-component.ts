import { ChangeDetectionStrategy, Component, effect, inject, input, output, OutputEmitterRef } from '@angular/core';
import { ReactiveFormsModule, FormGroup } from '@angular/forms';
import { IEventoFormulario, IEventoFormularioFeatures, IUsuarioRespuesta } from '../../interfaces/IUsuarioRespuesta';
import { FormularioService } from '../../../servicios/serviciosComponentes/formulario.service';
import { ITipoInstrumento } from '../../interfaces/apiInterfaces/ITipoInstrumento';
import { IInstrumento } from '../../interfaces/apiInterfaces/IInstrumento';

export type ModoFormulario = 'login' | 'registro' | 'editar';

export type ModoFormularioFeatures =
  | 'invernadero'
  | 'controlador-io-t'
  | 'tipo-instrumento'
  | 'instrumento'
  | 'medicion'
  | 'inteligencia'
  | 'socket';
export type OperacionCrud = 'crear' | 'actualizar' | 'eliminar';
@Component({
  selector: 'app-formulario-component',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './formulario-component.html',
  styleUrl: './formulario-component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class FormularioComponent {
  private formularioService = inject(FormularioService);
  //para usuarios

  modo = input<ModoFormulario>();
  datosIniciales = input<IUsuarioRespuesta | null>(null);
  enviar = output<IEventoFormulario>();

  //para features
  modoFeatures = input<ModoFormularioFeatures | null>(null);
  datosInicialesFeatures = input<unknown | null>(null);
  operacion = input<OperacionCrud>('crear');
  enviarFeatures = output<IEventoFormularioFeatures>();

  //para tiposdeinstrumentos
  tiposInstrumentos = input<ITipoInstrumento[]>([]);


  //PARA INSTRUMENTOS
  referenciaInstrumento = input<boolean>(false);

  instrumentoSeleccionado = input<IInstrumento[]>([]);
  tipoInstrumentoSeleccionado = input<ITipoInstrumento[]>([]);



  formulario!: FormGroup;

  actualizarFormularioEffect = effect(() => {

    const modo = this.modoFeatures();

    if (!modo) {
      return;
    }

    const datos = this.datosInicialesFeatures();

    console.log('🔄 DATOS FEATURES:', datos);

    this.formulario = this.formularioService.actualizarFormulario(
      modo,
      datos
    );

    console.log('🔄 FORMULARIO ACTUALIZADO:', this.formulario.getRawValue());
  });


  ngOnInit(): void {

    if (this.modo()) {
      this.formulario = this.formularioService.crearFormulario(
        this.modo()!,
        this.datosIniciales()
      );

    }
  }

  submit(): void {
    console.log('BOTÓN ACTUALIZAR PRESIONADO');

    console.log('Formulario válido:', this.formulario.valid);
    console.log('Datos:', this.formulario.getRawValue());
    this.enviar.emit({
      modo: this.modo()!,
      datos: this.formulario.getRawValue()
    });
  }

  submitFeatures(): void {



    console.log('🟡 formulario:', this.formulario);
    console.log('🟡 formulario válido:', this.formulario?.valid);
    console.log('🟡 datos del formulario:', this.formulario?.getRawValue());

    if (!this.modoFeatures()) {
      console.error('🔴 NO EXISTE modoFeatures');
      throw new Error('Modo de formulario no definido para features');
    }

    this.enviarFeatures.emit({
      modo: this.modoFeatures()!,
      operacion: this.operacion(),
      datos: this.formulario.getRawValue()
    });
  }

  seleccionarInstrumento(event: Event): void {
    const id = Number((event.target as HTMLSelectElement).value);
    const instrumento = this.instrumentoSeleccionado().find(item => item.id === id);
    if (!instrumento) return;
    this.formulario.patchValue({
      id: instrumento.id,
      referencia: instrumento.referencia,
    });


  }
  seleccionarTipoInstrumento(event: Event): void {
    const id = Number((event.target as HTMLSelectElement).value);
    const tipoInstrumento = this.tipoInstrumentoSeleccionado().find(item => item.id === id);
    if (!tipoInstrumento) return;
    this.formulario.patchValue({
      tipoInstrumentoId: tipoInstrumento.id,
      nombre: tipoInstrumento.nombre,
    });

  }

  actualizarReferencia(valor: string): void {
    if (valor.trim()) {
      this.formulario.get('referencia')?.setValue(valor.trim());
    }
  }


}