import { ITipoInstrumento } from './ITipoInstrumento';

export interface IInstrumento {

  id: number;

  controladorId: number;

  tipoInstrumentoId: number;

  referencia: string;

  estado: string;

  activo: boolean;

  createdAt: string;

  updatedAt: string;

  tipoInstrumento: ITipoInstrumento;

}