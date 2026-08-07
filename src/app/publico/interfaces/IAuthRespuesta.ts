// src/app/publico/interfaces/IAuthRespuesta.ts

export interface IAuthRespuesta {
  accessToken: string;
  refreshToken: string;
  tokenInterno: string;
  userId: string;
}