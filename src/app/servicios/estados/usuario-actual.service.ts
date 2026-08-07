import { Injectable, signal } from '@angular/core';
import { IUsuario } from '../../publico/interfaces/apiInterfaces/IUsuario';

@Injectable({
  providedIn: 'root'
})
export class UsuarioActualService {

  private usuario = signal<IUsuario | null>(null);

  usuarioActual = this.usuario.asReadonly();


  cargarUsuario(usuario: IUsuario): void {
    this.usuario.set(usuario);
  }


  limpiarUsuario(): void {
    this.usuario.set(null);
  }

}