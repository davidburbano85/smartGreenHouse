import { Component, input, output } from '@angular/core';
import { nombreColumna } from '../../utils/cambio-nombre-variables-mapper';

@Component({
  selector: 'app-tablas-component',
  standalone: true,
  imports: [],
  templateUrl: './tablas-component.html',
  styleUrl: './tablas-component.scss',
})
export class TablasComponent {


  // Recibe cualquier lista de objetos.
  //
  // Ejemplos:
  //
  // IUsuario[]
  // IInvernadero[]
  // IControladorIoT[]
  //
  // La tabla no conoce la entidad,
  // solamente recibe información para mostrar.
  datos = input.required<object[]>();



  // Emite la fila seleccionada.
  //
  // El componente padre decidirá
  // qué hacer con esa información.
  seleccionarFila = output<object>();

//vamos a hacer mapper en el html
nombreColumna=nombreColumna;

  // Obtiene automáticamente las columnas
  // usando las propiedades del primer objeto recibido.
  //
  // Ejemplo:
  //
  // {
  //   nombre:'Juan',
  //   edad:30,
  //   telefono:'12345'
  // }
  //
  // genera:
  //
  // [
  //   'nombre',
  //   'edad',
  //   'telefono'
  // ]
  get columnas(): string[] {


    const datosActuales = this.datos();


    // Si no hay información
    // no existen columnas para mostrar.
    if (datosActuales.length === 0) {

      return [];

    }


    return Object.keys(datosActuales[0]);

  }



  // Cuando el usuario selecciona
  // una fila de la tabla.
  seleccionar(fila: object): void {


    this.seleccionarFila.emit(fila);

  }



  // Permite obtener el valor de una celda.
  //
  // Como recibimos object,
  // TypeScript no permite hacer:
  //
  // fila[columna]
  //
  // directamente.
  //
  // Por eso convertimos temporalmente
  // el objeto a Record para poder acceder
  // mediante el nombre de la columna.
  valorCelda(
    fila: object,
    columna: string
  ): unknown {


    return (fila as Record<string, unknown>)[columna];

  }


}