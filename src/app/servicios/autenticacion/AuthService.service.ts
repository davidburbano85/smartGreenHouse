import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';
import { IAuthRespuesta } from '../../publico/interfaces/IAuthRespuesta';
import { ENTORNO, ENTORNO_IA } from '../../publico/interfaces/IEntorno';
import { InvernaderoYControlService } from '../estados/invernaderoYControl.service';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private invernaderocontroladorIoTService = inject(InvernaderoYControlService);

  private http = inject(HttpClient);

  private apiUrl = `${ENTORNO.api.urlBase}`;
  private signUpUrl = `${ENTORNO.api.urlSignUp}`;
  private IaUrl=`${ENTORNO_IA.api.urlBase}`;


  private accessTokenKey = 'accessToken';
  private refreshTokenKey = 'refreshToken';
  private userIdKey = 'userId';

loginIa(email: string, password: string): Observable<any> {
    const loginUrl = `${this.IaUrl}/login`;
    return this.http.post(
      loginUrl,
      {
        email,
        password
      }
    )

  }

  login(email: string, password: string): Observable<IAuthRespuesta> {
    const loginUrl = `${this.apiUrl}/auth/login`;
    return this.http.post<IAuthRespuesta>(
      loginUrl,
      {
        email,
        password
      }
    ).pipe(

      tap(respuesta => {
        this.guardarSesion(respuesta);
      })

    );

  }

  

  signUp(email: string, password: string, nombre:string): Observable<IAuthRespuesta> {
    const signUpUrl = `${this.signUpUrl}`;

    console.log('SignUp URL:', signUpUrl);

    return this.http.post<IAuthRespuesta>(signUpUrl, {
      email,
      password,
      nombre
    }).pipe(
      tap(respuesta => {
        this.guardarSesion(respuesta);
      })
    )
    
    ;
  }

  private guardarSesion(respuesta: IAuthRespuesta): void {

    localStorage.setItem(
      this.accessTokenKey,
      respuesta.accessToken
    );

    localStorage.setItem(
      this.refreshTokenKey,
      respuesta.refreshToken
    );

    localStorage.setItem(
      this.userIdKey,
      respuesta.userId
    );

  }

  obtenerAccessToken(): string | null {

    return localStorage.getItem(
      this.accessTokenKey
    );

  }


  obtenerRefreshToken(): string | null {

    return localStorage.getItem(
      this.refreshTokenKey
    );

  }


  obtenerUserId(): string | null {
    return localStorage.getItem(
      this.userIdKey
    );

  }


  cerrarSesion(): void {

    localStorage.removeItem(this.accessTokenKey);
    localStorage.removeItem(this.refreshTokenKey);
    localStorage.removeItem(this.userIdKey);
    this.invernaderocontroladorIoTService.limpiarContexto();
    console.log("sesion cerrada");

  }


  estaAutenticado(): boolean {

    return !!this.obtenerAccessToken();

  }

}

