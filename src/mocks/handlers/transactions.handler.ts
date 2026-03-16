import { Observable, of } from 'rxjs';
import { delay } from 'rxjs/operators';
import { Transaccion } from '../../app/core/models/transaction.model';
import { MOCK_TRANSACTIONS } from '../data/transactions.mock';

/** Simula GET /api/transacciones */
export const getTransaccionesMock = (): Observable<Transaccion[]> =>
  of([...MOCK_TRANSACTIONS]).pipe(delay(300));
