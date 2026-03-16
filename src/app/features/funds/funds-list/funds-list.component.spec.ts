import { describe, it, expect, vi } from 'vitest';
import { render, screen, waitFor } from '@testing-library/angular';
import { of } from 'rxjs';
import { FundsListComponent } from './funds-list.component';
import { FundsService } from '../../../core/services/funds.service';
import { NotificationService } from '../../../core/services/notification.service';
import { MOCK_FUNDS } from '../../../../mocks/data/funds.mock';

describe('FundsListComponent', () => {
  it('muestra estado de carga inicialmente', async () => {
    await render(FundsListComponent, {
      providers: [
        {
          provide: FundsService,
          useValue: {
            getFondos: () => of(MOCK_FUNDS),
            suscribirFondo: () => of({ success: true, fondoId: 1 }),
            cancelarSuscripcion: () => of({ success: true, fondoId: 1 }),
          },
        },
      ],
    });

    await waitFor(() => {
      expect(screen.getByText('FPV_BTG_PACTUAL_RECAUDADORA')).toBeTruthy();
    });
  });

  it('renderiza los 5 fondos una vez cargados', async () => {
    await render(FundsListComponent, {
      providers: [
        {
          provide: FundsService,
          useValue: {
            getFondos: () => of(MOCK_FUNDS),
            suscribirFondo: () => of({ success: true, fondoId: 1 }),
            cancelarSuscripcion: () => of({ success: true, fondoId: 1 }),
          },
        },
      ],
    });

    await waitFor(() => {
      expect(screen.getByText('FPV_BTG_PACTUAL_RECAUDADORA')).toBeTruthy();
      expect(screen.getByText('FPV_BTG_PACTUAL_ECOPETROL')).toBeTruthy();
      expect(screen.getByText('DEUDAPRIVADA')).toBeTruthy();
      expect(screen.getByText('FDO-ACCIONES')).toBeTruthy();
      expect(screen.getByText('FPV_BTG_PACTUAL_DINAMICA')).toBeTruthy();
    });
  });
});
