import { Injectable, computed, signal } from '@angular/core';
import { FondoSuscrito, MetodoNotificacion } from '../models/fund.model';
import { Transaccion, TipoTransaccion } from '../models/transaction.model';
import { SALDO_INICIAL } from '../constants/app.constants';

/** Store reactivo del usuario — saldo y suscripciones */
@Injectable({ providedIn: 'root' })
export class UserStore {
  private readonly _saldo = signal<number>(SALDO_INICIAL);
  private readonly _fondosSuscritos = signal<FondoSuscrito[]>([]);
  private readonly _transacciones = signal<Transaccion[]>([]);

  readonly saldo = this._saldo.asReadonly();
  readonly fondosSuscritos = this._fondosSuscritos.asReadonly();
  readonly transacciones = this._transacciones.asReadonly();

  /** Saldo disponible calculado restando los fondos suscritos del saldo total */
  /** Saldo disponible descontando el monto real invertido en cada fondo suscrito */
  readonly saldoDisponible = computed(() =>
    this._fondosSuscritos().reduce((acc, f) => acc - f.montoInvertido, this._saldo()),
  );

  /** Agrega una suscripcion a un fondo y registra la transaccion de apertura */
  agregarSuscripcion(fondo: FondoSuscrito): void {
    this._fondosSuscritos.update((fondos) => [...fondos, fondo]);
    this.registrarTransaccion({
      fondoId: fondo.fondoId,
      nombreFondo: fondo.nombre,
      tipo: 'apertura',
      monto: fondo.montoInvertido,
      metodoNotificacion: fondo.metodoNotificacion,
    });
  }

  /** Cancela la suscripcion a un fondo y registra la transaccion de cancelacion */
  cancelarSuscripcion(fondoId: number): void {
    const fondo = this._fondosSuscritos().find((f) => f.fondoId === fondoId);
    if (!fondo) return;
    this._fondosSuscritos.update((fondos) => fondos.filter((f) => f.fondoId !== fondoId));
    this.registrarTransaccion({
      fondoId: fondo.fondoId,
      nombreFondo: fondo.nombre,
      tipo: 'cancelacion',
      monto: fondo.montoMinimo,
      metodoNotificacion: fondo.metodoNotificacion,
    });
  }

  /** Verifica si el usuario esta suscrito a un fondo especifico */
  estaSubscrito(fondoId: number): boolean {
    return this._fondosSuscritos().some((f) => f.fondoId === fondoId);
  }

  private registrarTransaccion(params: {
    fondoId: number;
    nombreFondo: string;
    tipo: TipoTransaccion;
    monto: number;
    metodoNotificacion: MetodoNotificacion;
  }): void {
    const transaccion: Transaccion = {
      id: crypto.randomUUID(),
      fecha: new Date(),
      ...params,
    };
    this._transacciones.update((transacciones) => [transaccion, ...transacciones]);
  }
}
