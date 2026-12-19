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
                nombre: ' Control IoT'
            },
            {
                id: 'mostrarInstrumentos',
                nombre: 'Instrumentos'
            },
            {
                id: 'mostrarTipoInstrumentos',
                nombre: 'Tipo de Inst'
            },
            {
                id: 'mostrarMediciones',
                nombre: 'Mediciones'
            },



        ];


    }

    menuFeaturesInvernadero(): DesplegableItem[] {
        return [
            {
                id: 'ModuloInvernadero',
                nombre: ' Crear Invernadero'
            },
            {
                id: 'actualizarInvernadero',
                nombre: 'Actualizar Invernadero'
            }
        ];
    }

    menuFeaturesControladorIoT(): DesplegableItem[] {
        return [

            {
                id: 'crearControladorIot',
                nombre: 'Crear ControlIoT'
            },
            {
                id: 'actualizarControladorIot',
                nombre: 'actualizar ControlIot'
            }
        ];
    }

    menuFeaturesIntrumentos(): DesplegableItem[] {
        return [


            {
                id: 'crearInstrumento',
                nombre: 'Crear Insmto'
            },
            {
                id: 'actualizarInstrumento',
                nombre: 'Actualizar Inmsto'
            }
        ];
    }

    menuFeaturesTipoInstrumento(): DesplegableItem[] {
        return [
            {
                id: 'crearTipoInstrumento',
                nombre: 'Crear T.Insmto'
            },
            {
                id: 'actualizarTipoInstrumento',
                nombre: 'Actualizar T. Insmto'
            }
        ];
    }

}