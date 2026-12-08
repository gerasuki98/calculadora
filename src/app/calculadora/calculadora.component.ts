import { Component, inject } from '@angular/core';
import {
  CalculadoraOperacion,
  CalculadoraService,
} from './calculadora.service';

@Component({
  selector: 'app-calculadora',
  standalone: true,
  templateUrl: './calculadora.component.html',
  styleUrl: './calculadora.component.css',
})
export class CalculadoraComponent {
  readonly calculadora = inject(CalculadoraService);

  agregarDigito(digito: string): void {
    this.calculadora.agregarDigito(digito);
  }

  agregarDecimal(): void {
    this.calculadora.agregarDecimal();
  }

  elegirOperacion(operacion: CalculadoraOperacion): void {
    this.calculadora.elegirOperacion(operacion);
  }

  calcularResultado(): void {
    this.calculadora.calcularResultado();
  }

  limpiar(): void {
    this.calculadora.limpiar();
  }
}
