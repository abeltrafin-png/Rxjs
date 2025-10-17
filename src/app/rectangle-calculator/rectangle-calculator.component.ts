import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RectangleCalculatorService, CalculationHistory } from '../rectangle-calculator.service';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-rectangle-calculator',
  templateUrl: './rectangle-calculator.component.html',
  styleUrls: ['./rectangle-calculator.component.css'],
  standalone: true,
  imports: [CommonModule, FormsModule]
})
export class RectangleCalculatorComponent implements OnInit {
  length: number = 0;
  width: number = 0;
  area$: Observable<number>;
  history$: Observable<CalculationHistory[]>;

  constructor(private calculatorService: RectangleCalculatorService) {
    this.area$ = this.calculatorService.area$;
    this.history$ = this.calculatorService.history$;
  }

  ngOnInit(): void {}

  onLengthChange(value: string) {
    const length = parseFloat(value) || 0;
    this.length = length;
    this.calculatorService.setLength(length);
  }

  onWidthChange(value: string) {
    const width = parseFloat(value) || 0;
    this.width = width;
    this.calculatorService.setWidth(width);
  }
}
