//tenemos que cambiar la forma de recibir el api por que nos devolvera  un array en tipo de instrumento
//  y en instrumento, por lo que tenemos que mapearlo para que se vea bien en la tabla
import { IInstrumento } from "../interfaces/apiInterfaces/IInstrumento";
import { fechaLocalMapper } from "./fecha-local-mapper";

export function instrumentoTablaMapper(instrumento: IInstrumento) {

    return {
        ...instrumento,// esta linea si quieres mostrar todos los datos del instrumento, 
        
        //si no quieres mostrar todos los datos, puedes comentar esta linea y descomentar las siguientes lineas
        // id: instrumento.id,

        // referencia: instrumento.referencia,

        // estado: instrumento.estado,

        // activo: instrumento.activo,
            //de una vez cambiamos el formato de las fechas a 
            // un formato local para que se vea bien en la tabla 
            //podemos usar un mapper en otromapper.ts para mapear las fechas a un formato local
        createdAt: fechaLocalMapper(instrumento.createdAt),

        updatedAt: fechaLocalMapper(instrumento.updatedAt),

        tipoInstrumentoNombre: instrumento.tipoInstrumento.nombre,
        //agregamos el nombre del tipo de instrumento para que se vea en la tabla
        //esto se llama desestructuracion de objetos, y nos permite acceder a las 
        // propiedades del objeto tipoInstrumento

        tipoInstrumentoDescripcion: instrumento.tipoInstrumento.descripcion,

        tipoInstrumentoUnidadMedida: instrumento.tipoInstrumento.unidadMedida,
        // Fechas transformadas


    };
}