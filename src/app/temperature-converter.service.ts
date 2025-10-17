import { Injectable } from '@angular/core';
import { BehaviorSubject, combineLatest, map } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class TemperatureConverterService {
  private celsiusSubject = new BehaviorSubject<number>(0);
  private fahrenheitSubject = new BehaviorSubject<number>(32);
  private updating = false;

  celsius$ = this.celsiusSubject.asObservable();
  fahrenheit$ = this.fahrenheitSubject.asObservable();

  constructor() {
    // When Celsius changes, update Fahrenheit
    this.celsius$.subscribe((c: number) => {
      if (!this.updating) {
        this.updating = true;
        const f = (c * 9 / 5) + 32;
        this.fahrenheitSubject.next(f);
        this.updating = false;
      }
    });

    // When Fahrenheit changes, update Celsius
    this.fahrenheit$.subscribe((fahrenheit: number) => {
      if (!this.updating) {
        this.updating = true;
        const celsius = (fahrenheit - 32) * 5 / 9;
        this.celsiusSubject.next(celsius);
        this.updating = false;
      }
    });
  }

  setCelsius(value: number) {
    this.celsiusSubject.next(value);
  }

  setFahrenheit(value: number) {
    this.fahrenheitSubject.next(value);
  }
}

