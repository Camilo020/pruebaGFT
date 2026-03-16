import { describe, it, expect, beforeEach } from 'vitest';
import { TestBed } from '@angular/core/testing';
import { firstValueFrom } from 'rxjs';
import { FundsService } from './funds.service';
import { UserStore } from './user-store.service';
import { MOCK_FUNDS } from '../../../mocks/data/funds.mock';

describe('FundsService', () => {
  let service: FundsService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [FundsService, UserStore],
    });
    service = TestBed.inject(FundsService);
  });

  it('getFondos() retorna los 5 fondos del MOCK_FUNDS', async () => {
    const fondos = await firstValueFrom(service.getFondos());
    expect(fondos.length).toBe(5);
  });

  it('getFondos() retorna exactamente los fondos del mock', async () => {
    const fondos = await firstValueFrom(service.getFondos());
    expect(fondos[0].nombre).toBe('FPV_BTG_PACTUAL_RECAUDADORA');
    expect(fondos[1].nombre).toBe('FPV_BTG_PACTUAL_ECOPETROL');
    expect(fondos[2].nombre).toBe('DEUDAPRIVADA');
    expect(fondos[3].nombre).toBe('FDO-ACCIONES');
    expect(fondos[4].nombre).toBe('FPV_BTG_PACTUAL_DINAMICA');
  });

  it('el servicio usa los datos de mocks/data/funds.mock.ts', async () => {
    const fondos = await firstValueFrom(service.getFondos());
    fondos.forEach((fondo, index) => {
      expect(fondo.id).toBe(MOCK_FUNDS[index].id);
      expect(fondo.montoMinimo).toBe(MOCK_FUNDS[index].montoMinimo);
      expect(fondo.categoria).toBe(MOCK_FUNDS[index].categoria);
    });
  });

  it('suscribirFondo() llama al handler correcto y actualiza el store', async () => {
    const store = TestBed.inject(UserStore);
    const fondo = MOCK_FUNDS[0]; // FPV_BTG_PACTUAL_RECAUDADORA

    const respuesta = await firstValueFrom(service.suscribirFondo(fondo, 'email', fondo.montoMinimo));
    expect(respuesta.success).toBe(true);
    expect(respuesta.fondoId).toBe(fondo.id);
    expect(store.estaSubscrito(fondo.id)).toBe(true);
  });

  it('cancelarSuscripcion() llama al handler correcto y actualiza el store', async () => {
    const store = TestBed.inject(UserStore);
    const fondo = MOCK_FUNDS[2]; // DEUDAPRIVADA

    await firstValueFrom(service.suscribirFondo(fondo, 'sms', fondo.montoMinimo));
    expect(store.estaSubscrito(fondo.id)).toBe(true);

    const respuesta = await firstValueFrom(service.cancelarSuscripcion(fondo.id));
    expect(respuesta.success).toBe(true);
    expect(store.estaSubscrito(fondo.id)).toBe(false);
  });
});
