import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class TemaService {


  cambiarTema() {

    document.documentElement.classList.toggle(
      'modo-claro'
    );

  }


}