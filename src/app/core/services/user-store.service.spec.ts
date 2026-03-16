import { describe, it, expect, beforeEach } from 'vitest';
import { TestBed } from '@angular/core/testing';
import { UserStore } from './user-store.service';
import { FondoSuscrito } from '../models/fund.model';
import { SALDO_INICIAL } from '../constants/app.constants';

const fondoEjemplo: FondoSuscrito = {
  fondoId: 1,
  nombre: 'FPV_BTG_PACTUAL_RECAUDADORA',
  montoMinimo: 75000,
  montoInvertido: 75000,
  categoria: 'FPV',
  fechaSuscripcion: new Date(),
  metodoNotificacion: 'email',
};

describe('UserStore', () => {
  let store: UserStore;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    store = TestBed.inject(UserStore);
  });

  it('el saldo inicial es COP $500.000', () => {
    expect(store.saldo()).toBe(SALDO_INICIAL);
    expect(store.saldo()).toBe(500000);
  });

  it('saldoDisponible inicia igual al saldo total', () => {
    expect(store.saldoDisponible()).toBe(500000);
  });

  it('saldoDisponible se recalcula al suscribirse a un fondo', () => {
    store.agregarSuscripcion(fondoEjemplo);
    expect(store.saldoDisponible()).toBe(500000 - 75000);
    expect(store.saldoDisponible()).toBe(425000);
  });

  it('fondosSuscritos se actualiza correctamente al suscribirse', () => {
    expect(store.fondosSuscritos().length).toBe(0);
    store.agregarSuscripcion(fondoEjemplo);
    expect(store.fondosSuscritos().length).toBe(1);
    expect(store.fondosSuscritos()[0].fondoId).toBe(1);
  });

  it('registra una transacción de apertura al suscribirse', () => {
    store.agregarSuscripcion(fondoEjemplo);
    expect(store.transacciones().length).toBe(1);
    expect(store.transacciones()[0].tipo).toBe('apertura');
    expect(store.transacciones()[0].monto).toBe(75000);
  });

  it('al cancelar suscripción el monto vuelve al saldo disponible', () => {
    store.agregarSuscripcion(fondoEjemplo);
    expect(store.saldoDisponible()).toBe(425000);
    store.cancelarSuscripcion(1);
    expect(store.saldoDisponible()).toBe(500000);
  });

  it('fondosSuscritos se reduce al cancelar', () => {
    store.agregarSuscripcion(fondoEjemplo);
    expect(store.fondosSuscritos().length).toBe(1);
    store.cancelarSuscripcion(1);
    expect(store.fondosSuscritos().length).toBe(0);
  });

  it('registra una transacción de cancelación al cancelar', () => {
    store.agregarSuscripcion(fondoEjemplo);
    store.cancelarSuscripcion(1);
    expect(store.transacciones().length).toBe(2);
    expect(store.transacciones()[0].tipo).toBe('cancelacion');
  });

  it('estaSubscrito retorna false antes de suscribirse', () => {
    expect(store.estaSubscrito(1)).toBe(false);
  });

  it('estaSubscrito retorna true después de suscribirse', () => {
    store.agregarSuscripcion(fondoEjemplo);
    expect(store.estaSubscrito(1)).toBe(true);
  });

  it('no permite saldo negativo: saldoDisponible >= 0 con múltiples fondos', () => {
    store.agregarSuscripcion(fondoEjemplo); // -75000 → 425000
    store.agregarSuscripcion({ ...fondoEjemplo, fondoId: 3, montoMinimo: 50000, montoInvertido: 50000 }); // -50000 → 375000
    expect(store.saldoDisponible()).toBeGreaterThanOrEqual(0);
  });
});
