export type CategoriaFondo = 'FPV' | 'FIC';
export type MetodoNotificacion = 'email' | 'sms';

export interface Fondo {
  id: number;
  nombre: string;
  montoMinimo: number;
  categoria: CategoriaFondo;
}

export interface FondoSuscrito {
  fondoId: number;
  nombre: string;
  montoMinimo: number;
  montoInvertido: number;
  categoria: CategoriaFondo;
  fechaSuscripcion: Date;
  metodoNotificacion: MetodoNotificacion;
}

export interface SuscripcionResponse {
  success: boolean;
  fondoId: number;
}

export interface CancelacionResponse {
  success: boolean;
  fondoId: number;
}
