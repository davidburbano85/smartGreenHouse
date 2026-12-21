import { HttpClient, HttpParams } from '@angular/common/http';
import { inject } from '@angular/core';
import { Observable } from 'rxjs';

export abstract class BaseCrudService<T> {

    protected http = inject(HttpClient);
    protected abstract endpoint: string;
    protected abstract endpointSecundario: string;


    obtenerTodos(): Observable<T[]> {
        return this.http.get<T[]>(this.endpoint);
    }


    obtenerPorId(id: string): Observable<T> {
        return this.http.get<T>(
            `${this.endpoint}/${id}`
        );
    }
    obtener<R = T>(): Observable<R> {

        return this.http.get<R>(
            this.endpoint
        );

    }


    crear<R = T>(data: Partial<T>): Observable<R> {
        return this.http.post<R>(
            this.endpoint,
            data
        );
    }

    obtenerPorToken<R = T>(token: string): Observable<R> {
        const params = new HttpParams().set('token', token);

        return this.http.get<R>(
            this.endpoint,
            { params }
        );
    }

    crearConTokenControlador<R = T>(
        data: unknown,
        token: string
    ): Observable<R> {

        return this.http.post<R>(
            `${this.endpoint}?token=${token}`,
            data
        );

    }


    actualizar<R = T>(id: string, data: Partial<T>): Observable<R> {
        return this.http.put<R>(`${this.endpoint}/${id}`,
            data
        );
    }


    eliminar<R = boolean>(
        id: string
    ): Observable<R> {

        return this.http.delete<R>(
            `${this.endpoint}/${id}`
        );
    }

}