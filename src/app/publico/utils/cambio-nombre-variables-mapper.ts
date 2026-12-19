export const columnasMapper: Record<string, string> = {

  id: 'ID',
  nombre: 'Nombre',
  descripcion: 'Descripción',
  unidadMedida: 'Unidad de medida',
  activo: 'Activo',
  createdAt: 'Fecha de creación',
  updatedAt: 'Fecha de actualización',
  token: 'identificador para el controlador IoT',


  tipoInstrumentoNombre: "Nombre del instrumento",
  tipoInstrumentoDescripcion: "Descripción del instrumento",
  tipoInstrumentoUnidadMedida: "Unidad de medida",
  coordenadaX: "Coordenada X",
  coordenadaY: "Coordenada Y",
  cantidad: "Cantidad Medida",
  fechaHora: "Fecha y Hora",
  estado: "Estado",




};

export function nombreColumna(columna: string): string {

  return columnasMapper[columna] ?? columna;

}







