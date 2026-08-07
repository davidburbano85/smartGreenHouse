import { ChangeDetectionStrategy, Component, inject, input, output } from '@angular/core';
import { ReactiveFormsModule, FormGroup } from '@angular/forms';
import { IEventoFormulario, IUsuarioRespuesta } from '../../interfaces/IUsuarioRespuesta';
import { FormularioService } from '../../../servicios/serviciosComponentes/formulario.service';

export type ModoFormulario = 'login' | 'registro' | 'editar';

@Component({
  selector: 'app-formulario-component',
  standalone: true,
  imports: [ ReactiveFormsModule],
  templateUrl: './formulario-component.html',
  styleUrl: './formulario-component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class FormularioComponent {

  private formularioService = inject(FormularioService);

  modo = input.required<ModoFormulario>();

  datosIniciales = input<IUsuarioRespuesta | null>(null);

  enviar = output<IEventoFormulario>();

  formulario!: FormGroup;


  ngOnInit(): void {
    this.formulario = this.formularioService.crearFormulario(
      this.modo(),
      this.datosIniciales()
    );
  }


  submit(): void {
    this.enviar.emit({
      modo: this.modo(),
      datos: this.formulario.getRawValue()
    });
  }
}