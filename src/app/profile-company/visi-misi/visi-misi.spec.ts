import { ComponentFixture, TestBed } from '@angular/core/testing';

import { VisiMisi } from './visi-misi';

describe('VisiMisi', () => {
  let component: VisiMisi;
  let fixture: ComponentFixture<VisiMisi>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [VisiMisi]
    })
    .compileComponents();

    fixture = TestBed.createComponent(VisiMisi);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
