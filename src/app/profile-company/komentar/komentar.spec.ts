import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Komentar } from './komentar';

describe('Komentar', () => {
  let component: Komentar;
  let fixture: ComponentFixture<Komentar>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Komentar]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Komentar);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
