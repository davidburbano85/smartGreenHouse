export interface Resultado {
  estadisticas: Estadisticas;
  metricas: Metricas;
  predicciones: Prediccion[];
}

export interface Estadisticas {
  cantidad_registros: number;
  promedio: number;
  minimo: number;
  maximo: number;
  desviacion: number;
}

export interface Metricas {
  accuracy: number;
  precision: number;
  recall: number;
  f1: number;
}

export interface Prediccion {
  instrumento_id: number;
  estado: string;
  confianza: number;
  motivo: string;
}