import { Component, inject, input, output } from '@angular/core';
import { DesplegableItem } from '../../interfaces/IDesplegableItem';
import { EncabezadoComponent } from '../../../privado/componentesPrivados/encabezado-component/encabezado-component';

@Component({
  selector: 'app-desplegable-component',
  standalone: true,
  imports: [],
  templateUrl: './desplegable-component.html',
  styleUrl: './desplegable-component.scss',
})
export class DesplegableComponent {
  nombreBoton = input.required<string>();

  // Datos que recibe
  items = input.required<DesplegableItem[]>();

  // Evento que emite
  seleccionarItem = output<DesplegableItem>();

  // Estado interno
  abierto = false;

  toggle(): void {
    this.abierto = !this.abierto;
  }

  seleccionar(item: DesplegableItem) {

    this.abierto = false;

    this.seleccionarItem.emit(item);

  }

}