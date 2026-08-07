import { Injectable } from "@angular/core";
import { DesplegableItem } from "../../publico/interfaces/IDesplegableItem";

@Injectable({
    providedIn: 'root'
})
export class MenuService {
    menuUsuario(): DesplegableItem[] {
        return [
            {
                id: 'iniciarSesion',
                nombre: 'Iniciar Sesion'
            },
        
            {
                id: 'cerrarSesion',
                nombre: 'Cerrar sesion'
            },
            {
                id: 'actualizarDatos',
                nombre: 'Actualizar Datos'
            },
            {
                id: 'registrarUsuario',
                nombre: 'Registrar Usuario'
            }

        ];

    }

    // menuInvernadero(): DesplegableItem[] {
    //     return [
    //         {
    //             id: 'invernadero',
    //             nombre: 'Invernadero'

    //         }
    //     ]
    // }

    menuUsuarioPrivado(): DesplegableItem[] {
        return [
            {
                id: 'mostrarUsuarios',
                nombre: ' Usuario'
            },
            {
                id: 'mostrarInvernaderos',
                nombre: ' Invernaderos'
            },
            {
                id: 'mostrarControladorIot',
                nombre: ' Controlador IoT'
            },
            {
                id: 'mostrarInstrumentos',
                nombre: 'Sensores Instrumentos'
            },
            {
                id: 'mostrarMediciones',
                nombre: 'Mediciones'
            },
            {
                id: 'mostrarIA',
                nombre: 'Inteligencia Artificial'
            }


        ];
    }
}