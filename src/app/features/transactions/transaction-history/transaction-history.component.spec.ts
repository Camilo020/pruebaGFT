import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/angular';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { TransactionHistoryComponent } from './transaction-history.component';
import { UserStore } from '../../../core/services/user-store.service';

describe('TransactionHistoryComponent', () => {
  it('muestra empty state cuando no hay transacciones', async () => {
    await render(TransactionHistoryComponent, {
      providers: [provideRouter([])],
    });

    expect(screen.getByText('Sin transacciones')).toBeTruthy();
  });

  it('renderiza la tabla cuando hay transacciones', async () => {
    const { fixture } = await render(TransactionHistoryComponent, {
      providers: [provideRouter([])],
    });

    const userStore = TestBed.inject(UserStore);
    userStore.agregarSuscripcion({
      fondoId: 1,
      nombre: 'FPV_BTG_PACTUAL_RECAUDADORA',
      montoMinimo: 75000,
      montoInvertido: 75000,
      categoria: 'FPV',
      fechaSuscripcion: new Date(),
      metodoNotificacion: 'email',
    });

    fixture.detectChanges();

    expect(screen.queryByText('Sin transacciones')).toBeNull();
    expect(screen.getByText('FPV_BTG_PACTUAL_RECAUDADORA')).toBeTruthy();
  });

  it('las transacciones aparecen en orden descendente (más recientes primero)', async () => {
    const { fixture } = await render(TransactionHistoryComponent, {
      providers: [provideRouter([])],
    });

    const userStore = TestBed.inject(UserStore);

    userStore.agregarSuscripcion({
      fondoId: 1,
      nombre: 'FPV_BTG_PACTUAL_RECAUDADORA',
      montoMinimo: 75000,
      montoInvertido: 75000,
      categoria: 'FPV',
      fechaSuscripcion: new Date(),
      metodoNotificacion: 'email',
    });

    userStore.agregarSuscripcion({
      fondoId: 2,
      nombre: 'FPV_BTG_PACTUAL_ECOPETROL',
      montoMinimo: 125000,
      montoInvertido: 125000,
      categoria: 'FPV',
      fechaSuscripcion: new Date(),
      metodoNotificacion: 'sms',
    });

    fixture.detectChanges();

    // La primera transacción en el array es la más reciente (se inserta al inicio)
    expect(userStore.transacciones()[0].nombreFondo).toBe('FPV_BTG_PACTUAL_ECOPETROL');
  });

  it('formato de fecha es correcto (DD/MM/YYYY HH:mm:ss)', async () => {
    const { fixture } = await render(TransactionHistoryComponent, {
      providers: [provideRouter([])],
    });

    const userStore = TestBed.inject(UserStore);
    userStore.agregarSuscripcion({
      fondoId: 3,
      nombre: 'DEUDAPRIVADA',
      montoMinimo: 50000,
      montoInvertido: 50000,
      categoria: 'FIC',
      fechaSuscripcion: new Date(),
      metodoNotificacion: 'email',
    });

    fixture.detectChanges();

    const patron = /\d{2}\/\d{2}\/\d{4} \d{2}:\d{2}:\d{2}/;
    const celdas = screen.getAllByRole('cell');
    const celdaFecha = celdas.find(celda => patron.test(celda.textContent ?? ''));
    expect(celdaFecha).toBeTruthy();
  });

  it('formatearFecha produce el formato correcto', async () => {
    const { fixture } = await render(TransactionHistoryComponent, {
      providers: [provideRouter([])],
    });

    const comp = fixture.componentInstance as unknown as { formatearFecha: (d: Date) => string };
    const fecha = new Date(2024, 0, 5, 9, 3, 7); // 05/01/2024 09:03:07
    expect(comp.formatearFecha(fecha)).toBe('05/01/2024 09:03:07');
  });
});
