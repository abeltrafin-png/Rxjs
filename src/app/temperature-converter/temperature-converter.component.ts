import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TemperatureConverterService } from '../temperature-converter.service';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-temperature-converter',
  templateUrl: './temperature-converter.component.html',
  styleUrls: ['./temperature-converter.component.css'],
  standalone: true,
  imports: [CommonModule, FormsModule]
})
export class TemperatureConverterComponent implements OnInit {
  celsius$: Observable<number>;
  fahrenheit$: Observable<number>;

  constructor(private converterService: TemperatureConverterService) {
    this.celsius$ = this.converterService.celsius$;
    this.fahrenheit$ = this.converterService.fahrenheit$;
  }

  ngOnInit(): void {}

  onCelsiusChange(value: string) {
    const celsius = parseFloat(value) || 0;
    this.converterService.setCelsius(celsius);
  }

  onFahrenheitChange(value: string) {
    const fahrenheit = parseFloat(value) || 0;
    this.converterService.setFahrenheit(fahrenheit);
  }
}
