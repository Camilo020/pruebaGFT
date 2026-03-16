import { MetodoNotificacion } from './fund.model';

export type TipoTransaccion = 'apertura' | 'cancelacion';

export interface Transaccion {
  id: string;
  fondoId: number;
  nombreFondo: string;
  tipo: TipoTransaccion;
  monto: number;
  fecha: Date;
  metodoNotificacion: MetodoNotificacion;
}
