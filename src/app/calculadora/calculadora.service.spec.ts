import { TestBed } from '@angular/core/testing';
import { CalculadoraService } from './calculadora.service';

describe('CalculadoraService', () => {
  let service: CalculadoraService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(CalculadoraService);
  });

  it('suma dos numeros', () => {
    service.agregarDigito('2');
    service.elegirOperacion('+');
    expect(service.expression()).toBe('2 +');
    expect(service.preview()).toBe('2');

    service.agregarDigito('3');
    expect(service.expression()).toBe('2 + 3');
    expect(service.preview()).toBe('5');

    service.calcularResultado();

    expect(service.display()).toBe('5');
    expect(service.expression()).toBe('2 + 3 =');
    expect(service.preview()).toBe('5');
  });

  it('resta, multiplica y divide', () => {
    service.agregarDigito('9');
    service.elegirOperacion('-');
    service.agregarDigito('4');
    service.calcularResultado();
    expect(service.display()).toBe('5');

    service.limpiar();
    service.agregarDigito('6');
    service.elegirOperacion('*');
    service.agregarDigito('7');
    service.calcularResultado();
    expect(service.display()).toBe('42');

    service.limpiar();
    service.agregarDigito('8');
    service.elegirOperacion('/');
    service.agregarDigito('2');
    service.calcularResultado();
    expect(service.display()).toBe('4');
  });

  it('muestra un error al dividir entre cero', () => {
    service.agregarDigito('5');
    service.elegirOperacion('/');
    service.agregarDigito('0');
    expect(service.preview()).toBe('No se puede dividir entre cero');

    service.calcularResultado();

    expect(service.display()).toBe('No se puede dividir entre cero');
  });

  it('permite limpiar despues de un error', () => {
    service.agregarDigito('1');
    service.elegirOperacion('/');
    service.agregarDigito('0');
    service.calcularResultado();
    service.limpiar();

    expect(service.display()).toBe('0');
  });
});
