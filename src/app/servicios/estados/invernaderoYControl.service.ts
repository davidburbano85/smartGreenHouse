import { Injectable, inject, signal } from '@angular/core';

import { InvernaderoService } from '../api/invernadero.service';
import { ControladorIoTService } from '../api/controladorIoT.service';

import { IInvernadero } from '../../publico/interfaces/apiInterfaces/IInvernadero';
import { IControladorIoT } from '../../publico/interfaces/apiInterfaces/IControladorIoT';

@Injectable({
  providedIn: 'root'
})
export class InvernaderoYControlService {

  private invernaderoService = inject(InvernaderoService);
  private controladorIoTService = inject(ControladorIoTService);

  private readonly invernaderoIdKey = 'invernaderoId';
  private readonly controladorIoTIdKey = 'controladorIoTId';
  private readonly controladorIoTTokenKey = 'controladorIoTToken';
  invernaderoIdActual=signal<string | null>(localStorage.getItem(this.invernaderoIdKey));

  invernaderos = signal<IInvernadero[]>([]);
  controladoresIoT = signal<IControladorIoT[]>([]);

  // ============================================================
  // INVERNADEROS
  // ============================================================

  cargarInvernaderos(): void {

    this.invernaderoService.obtenerTodos().subscribe({
      next: (invernaderos) => {
        this.invernaderos.set(invernaderos);
        console.log('🌱 INVERNADEROS CARGADOS:', invernaderos);
      },
      error: (error) => {
        console.error(' ERROR CARGANDO INVERNADEROS:', error);
        this.invernaderos.set([]);
      }
    });
  }

  // ============================================================
  // CONTROLADORES DEL INVERNADERO
  // ============================================================

  cargarControladoresIoT(invernaderoId: string): void {
    this.controladoresIoT.set([]);
    localStorage.removeItem(this.controladorIoTIdKey);
    localStorage.removeItem(this.controladorIoTTokenKey);


    this.controladorIoTService
      .obtenerPorInvernadero(invernaderoId)
      .subscribe({

        next: (controlador) => {

          console.log(
            '🤖 CONTROLADOR DEL INVERNADERO:',
            invernaderoId,
            controlador
          );

          this.controladoresIoT.set([controlador]);
          if (controlador.token) {
            localStorage.setItem(
              this.controladorIoTTokenKey,
              controlador.token
            );
          }

          this.guardarControladorIoT(
            String(controlador.id)
          );

        },

        error: (error) => {

          if (error.status === 404) {
            console.log(
              'ℹ️ Este invernadero no tiene controlador IoT'
            );

            this.controladoresIoT.set([]);

            localStorage.removeItem(this.controladorIoTIdKey);
            localStorage.removeItem(this.controladorIoTTokenKey);

            return;
          }

          console.error(
            '❌ ERROR CARGANDO CONTROLADOR IoT:',
            error
          );

          this.controladoresIoT.set([]);
        }
      });
  }

  // ============================================================
  // INVERNADERO ACTUAL
  // ============================================================

  guardarInvernadero(id: string): void {
    localStorage.setItem(this.invernaderoIdKey, String(id));
    this.invernaderoIdActual.set(String(id));
    console.log(' INVERNADERO ACTUAL GUARDADO:', id);
  }

  obtenerInvernaderoId(): string | null {
    return localStorage.getItem(this.invernaderoIdKey);
    
  }

  // ============================================================
  // CONTROLADOR ACTUAL
  // ============================================================

  guardarControladorIoT(id: string): void {

    localStorage.setItem(this.controladorIoTIdKey, String(id));

    console.log(' CONTROLADOR IoT ACTUAL GUARDADO:', id);
  }

  obtenerControladorIoTId(): string | null {

    return localStorage.getItem(this.controladorIoTIdKey);
  }
  obtenerTokenControladorIoT(): string | null {

    return localStorage.getItem(this.controladorIoTTokenKey);
  }
  

  // ============================================================
  // OBTENER DATOS
  // ============================================================

  obtenerInvernaderos(): IInvernadero[] {
    return this.invernaderos();
  }

  obtenerControladoresIoT(): IControladorIoT[] {
    return this.controladoresIoT();
  }

  // ============================================================
  // SELECCIONAR INVERNADERO
  // ============================================================

  seleccionarInvernadero(invernaderoId: string): void {

    if (!invernaderoId) {
      return;
    }

    // Primero guardamos el invernadero
    this.guardarInvernadero(invernaderoId);

    // Después consultamos SU controlador
    this.cargarControladoresIoT(invernaderoId);
  }

  // ============================================================
  // LIMPIAR CONTEXTO
  // ============================================================

  limpiarContexto(): void {

    localStorage.removeItem(this.invernaderoIdKey);
    localStorage.removeItem(this.controladorIoTIdKey);
    localStorage.removeItem(this.controladorIoTTokenKey);
    this.invernaderoIdActual.set(null);
    this.controladoresIoT.set([]);
    console.log('🧹 CONTEXTO DE INVERNADERO Y CONTROLADOR LIMPIADO');
  }
}