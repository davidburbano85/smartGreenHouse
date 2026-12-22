import { ModoFormularioFeatures } from "../componentes/formulario-component/formulario-component";

export type ModoFormulario = 'login' | 'registro' | 'editar';

export interface IUsuarioRespuesta {
  nombre: string;
  email: string;
  password?: string;
  activo?: boolean;
  correo?: string; // Alias para email
}

export interface IEventoFormulario {
  modo: ModoFormulario;
  datos: IUsuarioRespuesta;
}

export type OperacionCrud = 'crear' | 'actualizar' | 'eliminar';

export interface IEventoFormularioFeatures <T = unknown> {
  modo: ModoFormularioFeatures;
  operacion: OperacionCrud;
  datos: T;
}