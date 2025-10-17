import { Injectable } from '@angular/core';
import { BehaviorSubject, combineLatest, map } from 'rxjs';

export interface CalculationHistory {
  length: number;
  width: number;
  area: number;
  timestamp: Date;
}

@Injectable({
  providedIn: 'root'
})
export class RectangleCalculatorService {
  private lengthSubject = new BehaviorSubject<number>(0);
  private widthSubject = new BehaviorSubject<number>(0);
  private historySubject = new BehaviorSubject<CalculationHistory[]>([]);

  length$ = this.lengthSubject.asObservable();
  width$ = this.widthSubject.asObservable();
  history$ = this.historySubject.asObservable();

  area$ = combineLatest([this.length$, this.width$]).pipe(
    map(([length, width]) => length * width)
  );

  setLength(length: number) {
    this.lengthSubject.next(length);
    this.updateHistory();
  }

  setWidth(width: number) {
    this.widthSubject.next(width);
    this.updateHistory();
  }

  private updateHistory() {
    const length = this.lengthSubject.value;
    const width = this.widthSubject.value;
    const area = length * width;

    if (length > 0 && width > 0) {
      const currentHistory = this.historySubject.value;
      const newEntry: CalculationHistory = {
        length,
        width,
        area,
        timestamp: new Date()
      };

      const updatedHistory = [newEntry, ...currentHistory].slice(0, 5);
      this.historySubject.next(updatedHistory);
    }
  }

  getHistory(): CalculationHistory[] {
    return this.historySubject.value;
  }
}
