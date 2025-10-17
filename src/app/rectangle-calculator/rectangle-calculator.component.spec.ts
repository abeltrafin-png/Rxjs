import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormsModule } from '@angular/forms';
import { RectangleCalculatorComponent } from './rectangle-calculator.component';
import { RectangleCalculatorService } from '../rectangle-calculator.service';

describe('RectangleCalculatorComponent', () => {
  let component: RectangleCalculatorComponent;
  let fixture: ComponentFixture<RectangleCalculatorComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [RectangleCalculatorComponent],
      imports: [FormsModule],
      providers: [RectangleCalculatorService]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RectangleCalculatorComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
