import { MetodoNotificacion } from './fund.model';

export interface Usuario {
  id: string;
  nombre: string;
  saldo: number;
  metodoNotificacion: MetodoNotificacion;
}
