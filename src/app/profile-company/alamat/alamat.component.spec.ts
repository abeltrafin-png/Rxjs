import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Alamat } from './alamat';

describe('Alamat', () => {
  let component: Alamat;
  let fixture: ComponentFixture<Alamat>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Alamat]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Alamat);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
