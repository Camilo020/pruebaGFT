import { describe, it, expect, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/angular';
import userEvent from '@testing-library/user-event';
import { FundCardComponent } from './fund-card.component';
import { Fondo } from '../../../core/models/fund.model';

const fondoFPV: Fondo = {
  id: 1,
  nombre: 'FPV_BTG_PACTUAL_RECAUDADORA',
  montoMinimo: 75000,
  categoria: 'FPV',
};

const fondoFIC: Fondo = {
  id: 3,
  nombre: 'DEUDAPRIVADA',
  montoMinimo: 50000,
  categoria: 'FIC',
};

describe('FundCardComponent', () => {
  it('renderiza el nombre del fondo correctamente', async () => {
    await render(FundCardComponent, {
      inputs: {
        fondo: fondoFPV,
        estaSubscrito: false,
        saldoDisponible: 500000,
      },
    });

    expect(screen.getByText('FPV_BTG_PACTUAL_RECAUDADORA')).toBeTruthy();
  });

  it('muestra badge FPV con texto correcto', async () => {
    await render(FundCardComponent, {
      inputs: {
        fondo: fondoFPV,
        estaSubscrito: false,
        saldoDisponible: 500000,
      },
    });

    expect(screen.getByText('FPV')).toBeTruthy();
  });

  it('muestra badge FIC con texto correcto', async () => {
    await render(FundCardComponent, {
      inputs: {
        fondo: fondoFIC,
        estaSubscrito: false,
        saldoDisponible: 500000,
      },
    });

    expect(screen.getByText('FIC')).toBeTruthy();
  });

  it('botón "Suscribirse" está deshabilitado cuando saldo < montoMinimo', async () => {
    await render(FundCardComponent, {
      inputs: {
        fondo: fondoFPV, // montoMinimo: 75000
        estaSubscrito: false,
        saldoDisponible: 50000, // saldo menor
      },
    });

    const boton = screen.getByRole('button', { name: /suscribirse/i });
    expect(boton).toBeDisabled();
  });

  it('botón "Suscribirse" está habilitado cuando saldo >= montoMinimo', async () => {
    await render(FundCardComponent, {
      inputs: {
        fondo: fondoFPV, // montoMinimo: 75000
        estaSubscrito: false,
        saldoDisponible: 75000, // saldo exacto
      },
    });

    const boton = screen.getByRole('button', { name: /suscribirse/i });
    expect(boton).not.toBeDisabled();
  });

  it('botón "Cancelar suscripción" solo visible si el fondo está suscrito', async () => {
    await render(FundCardComponent, {
      inputs: {
        fondo: fondoFPV,
        estaSubscrito: true,
        saldoDisponible: 425000,
      },
    });

    expect(screen.getByRole('button', { name: /cancelar suscripción/i })).toBeTruthy();
    expect(screen.queryByRole('button', { name: /suscribirse/i })).toBeNull();
  });

  it('no muestra botón "Cancelar" si el fondo no está suscrito', async () => {
    await render(FundCardComponent, {
      inputs: {
        fondo: fondoFPV,
        estaSubscrito: false,
        saldoDisponible: 500000,
      },
    });

    expect(screen.queryByRole('button', { name: /cancelar/i })).toBeNull();
  });

  it('al hacer click en "Suscribirse" emite el output onSuscribir', async () => {
    const user = userEvent.setup();
    const salidas: Fondo[] = [];

    await render(FundCardComponent, {
      inputs: {
        fondo: fondoFPV,
        estaSubscrito: false,
        saldoDisponible: 500000,
      },
      on: {
        Suscribir: (fondo: Fondo) => salidas.push(fondo),
      },
    });

    const boton = screen.getByRole('button', { name: /suscribirse/i });
    await user.click(boton);

    expect(salidas.length).toBe(1);
    expect(salidas[0].id).toBe(fondoFPV.id);
  });

  it('muestra mensaje de saldo insuficiente cuando no puede suscribirse', async () => {
    await render(FundCardComponent, {
      inputs: {
        fondo: fondoFPV,
        estaSubscrito: false,
        saldoDisponible: 10000,
      },
    });

    expect(screen.getByText(/saldo insuficiente/i)).toBeTruthy();
  });

  it('muestra badge "Suscrito" cuando el fondo está suscrito', async () => {
    await render(FundCardComponent, {
      inputs: {
        fondo: fondoFPV,
        estaSubscrito: true,
        saldoDisponible: 425000,
      },
    });

    expect(screen.getByText('Suscrito')).toBeTruthy();
  });
});
