import { Observable, of } from 'rxjs';
import { delay } from 'rxjs/operators';
import { Fondo } from '../../app/core/models/fund.model';
import { MOCK_FUNDS } from '../data/funds.mock';

/** Simula GET /api/fondos */
export const getFondosMock = (): Observable<Fondo[]> => of([...MOCK_FUNDS]).pipe(delay(400));
