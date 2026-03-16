import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { Transaccion } from '../models/transaction.model';
import { UserStore } from './user-store.service';
import { getTransaccionesMock } from '../../../mocks/handlers/transactions.handler';

/** Servicio para gestionar el historial de transacciones */
@Injectable({ providedIn: 'root' })
export class TransactionService {
  private readonly userStore = inject(UserStore);

  /** Obtiene transacciones del mock para precarga inicial */
  getTransaccionesIniciales(): Observable<Transaccion[]> {
    return getTransaccionesMock();
  }

  /** Obtiene las transacciones en tiempo real desde el store reactivo */
  getTransacciones(): readonly Transaccion[] {
    return this.userStore.transacciones();
  }
}
