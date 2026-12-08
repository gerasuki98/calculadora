import { Injectable, signal } from '@angular/core';

export type CalculadoraOperacion = '+' | '-' | '*' | '/';

@Injectable({
  providedIn: 'root',
})
export class CalculadoraService {
  readonly display = signal('0');
  readonly operacion = signal<CalculadoraOperacion | null>(null);
  readonly expression = signal('0');
  readonly preview = signal('0');

  private valorGuardado: number | null = null;
  private esperandoOperando = false;
  private hayError = false;

  agregarDigito(digito: string): void {
    if (this.hayError) {
      this.limpiar();
    }

    if (!/^\d$/.test(digito)) {
      return;
    }

    if (this.esperandoOperando) {
      this.display.set(digito);
      this.esperandoOperando = false;
      this.actualizarVistas();
      return;
    }

    const actual = this.display();
    this.display.set(actual === '0' ? digito : actual + digito);
    this.actualizarVistas();
  }

  agregarDecimal(): void {
    if (this.hayError) {
      this.limpiar();
    }

    if (this.esperandoOperando) {
      this.display.set('0.');
      this.esperandoOperando = false;
      this.actualizarVistas();
      return;
    }

    if (!this.display().includes('.')) {
      this.display.update((valor) => valor + '.');
      this.actualizarVistas();
    }
  }

  elegirOperacion(operacion: CalculadoraOperacion): void {
    if (this.hayError) {
      return;
    }

    const valorActual = Number(this.display());

    if (this.valorGuardado === null) {
      this.valorGuardado = valorActual;
    } else if (!this.esperandoOperando) {
      const resultado = this.calcular(this.valorGuardado, valorActual, this.operacion());

      if (resultado === null) {
        this.mostrarDivisionCero();
        return;
      }

      this.valorGuardado = resultado;
      this.display.set(this.formatear(resultado));
    }

    this.operacion.set(operacion);
    this.esperandoOperando = true;
    this.actualizarVistas();
  }

  calcularResultado(): void {
    if (this.hayError || this.valorGuardado === null || this.operacion() === null) {
      return;
    }

    const primero = this.valorGuardado;
    const segundo = Number(this.display());
    const operacion = this.operacion();
    const resultado = this.calcular(
      primero,
      segundo,
      operacion,
    );

    if (resultado === null) {
      this.mostrarDivisionCero();
      return;
    }

    const textoResultado = this.formatear(resultado);
    this.display.set(textoResultado);
    this.expression.set(`${this.formatear(primero)} ${this.obtenerSimbolo(operacion)} ${this.formatear(segundo)} =`);
    this.preview.set(textoResultado);
    this.valorGuardado = null;
    this.operacion.set(null);
    this.esperandoOperando = true;
  }

  limpiar(): void {
    this.display.set('0');
    this.operacion.set(null);
    this.valorGuardado = null;
    this.esperandoOperando = false;
    this.hayError = false;
    this.expression.set('0');
    this.preview.set('0');
  }

  private calcular(
    primero: number,
    segundo: number,
    operacion: CalculadoraOperacion | null,
  ): number | null {
    switch (operacion) {
      case '+':
        return primero + segundo;
      case '-':
        return primero - segundo;
      case '*':
        return primero * segundo;
      case '/':
        return segundo === 0 ? null : primero / segundo;
      default:
        return segundo;
    }
  }

  private mostrarDivisionCero(): void {
    this.display.set('No se puede dividir entre cero');
    this.expression.set('No se puede dividir entre cero');
    this.preview.set('No se puede dividir entre cero');
    this.operacion.set(null);
    this.valorGuardado = null;
    this.esperandoOperando = false;
    this.hayError = true;
  }

  private actualizarVistas(): void {
    const operacion = this.operacion();
    const primero = this.valorGuardado;

    if (operacion === null || primero === null) {
      this.expression.set(this.display());
      this.preview.set(this.display());
      return;
    }

    const simbolo = this.obtenerSimbolo(operacion);

    if (this.esperandoOperando) {
      this.expression.set(`${this.formatear(primero)} ${simbolo}`);
      this.preview.set(this.formatear(primero));
      return;
    }

    const segundo = Number(this.display());
    this.expression.set(`${this.formatear(primero)} ${simbolo} ${this.display()}`);

    if (operacion === '/' && segundo === 0) {
      this.preview.set('No se puede dividir entre cero');
      return;
    }

    const resultado = this.calcular(primero, segundo, operacion);
    this.preview.set(resultado === null ? 'No se puede dividir entre cero' : this.formatear(resultado));
  }

  private obtenerSimbolo(operacion: CalculadoraOperacion | null): string {
    switch (operacion) {
      case '+':
        return '+';
      case '-':
        return '−';
      case '*':
        return '×';
      case '/':
        return '÷';
      default:
        return '';
    }
  }

  private formatear(valor: number): string {
    if (!Number.isFinite(valor)) {
      this.hayError = true;
      return 'Error';
    }

    if (Object.is(valor, -0)) {
      return '0';
    }

    return Number.isInteger(valor) ? String(valor) : String(Number(valor.toFixed(12)));
  }
}
