export type ModoFormulario = 'login' | 'registro' | 'editar';

export interface IUsuarioRespuesta {
  nombre: string;
  email: string;
  password?: string;
}

export interface IEventoFormulario {
  modo: ModoFormulario;
  datos: IUsuarioRespuesta;
}