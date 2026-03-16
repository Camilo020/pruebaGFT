import { Injectable, isDevMode } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class LogService {
  /** Registra un mensaje de debug solo en dev */
  debug(mensaje: string, ...datos: unknown[]): void {
    if (isDevMode()) {
      // eslint-disable-next-line no-console
      console.log(`[DEBUG] ${mensaje}`, ...datos);
    }
  }

  /** Registra un error solo en dev */
  error(mensaje: string, ...datos: unknown[]): void {
    if (isDevMode()) {
      console.error(`[ERROR] ${mensaje}`, ...datos);
    }
  }
}
