import { Component, inject, OnDestroy, OnInit, signal } from '@angular/core';

import { SocketService } from '../../../servicios/api/socket.service';

@Component({
  selector: 'app-socket-component',
  imports: [],
  templateUrl: './socket-component.html',
  styleUrl: './socket-component.scss',
})
export class SocketComponent implements OnInit, OnDestroy {

  private readonly socketService = inject(SocketService);

  mensaje = signal('');

  respuesta = signal('');
  estado = signal('');
  horaEnvio = signal('');
  horaRespuesta = signal('');
  tiempoRespuesta = signal(0);

  ngOnInit(): void {
    console.log('Componente iniciado');
  }

  enviar(): void {

    const mensajeActual = this.mensaje().trim();

    if (!mensajeActual) {
      return;
    }

    const inicio = performance.now();// performance.now() para medir el tiempo de respuesta

    // Estado inicial
    this.estado.set('enviando');
    this.horaEnvio.set(new Date().toISOString());
    this.horaRespuesta.set('');
    this.tiempoRespuesta.set(0);

    console.log(' ENVIANDO:',mensajeActual,this.horaEnvio());

    this.socketService.enviarMensaje(mensajeActual)
      .subscribe({
        next: (respuesta: any) => {
          const fin = performance.now();
          console.log('RESPUESTA COMPLETA DEL BACKEND:',respuesta);
          // ⏱Tiempo total
          this.tiempoRespuesta.set(Math.round(fin - inicio));
          //  Estado recibido
          this.estado.set('recibido');
          this.horaRespuesta.set(new Date().toISOString());
          //  Extraer respuesta del backend
          const textoRespuesta =
            typeof respuesta === 'string'
              ? respuesta
              : respuesta?.respuesta ?? '';

          this.respuesta.set(textoRespuesta);

          //  Limpiar input
          this.mensaje.set('');

          console.log(' TEXTO MOSTRADO:',this.respuesta());

          console.log('TIEMPO TOTAL:',this.tiempoRespuesta(),'ms');
        },

        error: (error) => {

          console.error('ERROR HTTP:',error);

          this.estado.set('error');

          this.horaRespuesta.set(new Date().toISOString());
        }

      });
  }

  ngOnDestroy(): void {

    console.log(' SocketComponent destruido');
  }
}