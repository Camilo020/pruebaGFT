import { describe, it, expect } from 'vitest';
import { CurrencyCopPipe } from './currency-cop.pipe';

describe('CurrencyCopPipe', () => {
  let pipe: CurrencyCopPipe;

  beforeEach(() => {
    pipe = new CurrencyCopPipe();
  });

  it('formatea 500000 como COP $500.000', () => {
    expect(pipe.transform(500000)).toBe('COP $500.000');
  });

  it('formatea 75000 como COP $75.000', () => {
    expect(pipe.transform(75000)).toBe('COP $75.000');
  });

  it('formatea 0 como COP $0', () => {
    expect(pipe.transform(0)).toBe('COP $0');
  });

  it('formatea 125000 como COP $125.000', () => {
    expect(pipe.transform(125000)).toBe('COP $125.000');
  });

  it('formatea 1000000 como COP $1.000.000', () => {
    expect(pipe.transform(1000000)).toBe('COP $1.000.000');
  });
});
