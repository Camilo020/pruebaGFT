import { Pipe, PipeTransform } from '@angular/core';

/** Formatea valor moneda COP con separadores de miles */
@Pipe({
  name: 'currencyCop',
  standalone: true,
})
export class CurrencyCopPipe implements PipeTransform {
  transform(valor: number): string {
    return `COP $${valor.toLocaleString('es-CO')}`;
  }
}
