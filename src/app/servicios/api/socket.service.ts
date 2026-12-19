import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { AuthService } from '../autenticacion/AuthService.service';

@Injectable({
  providedIn: 'root'
})
export class SocketService {

  private readonly authService = inject(AuthService);
  private readonly http = inject(HttpClient);

  private readonly apiSocketUrl =
    'https://agroinvernaderobackend.onrender.com/api/websocket/enviar';

  enviarMensaje(mensaje: string): Observable<any> {

    const idControlador =localStorage.getItem('controladorIoTId');

    console.log('ID del controlador:',idControlador);

    if (!idControlador) {
      throw new Error('No se pudo obtener el ID del controlador.');
    }

    console.log('🚀 POST SALE:',mensaje,new Date().toISOString());

    return this.http.post<any>(
      `${this.apiSocketUrl}/${idControlador}`,
      JSON.stringify(mensaje),
      {
        headers: {
          'Content-Type': 'application/json'
        }
      }
    );
  }
}
