import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProfileCompany } from './profile-company';

describe('ProfileCompany', () => {
  let component: ProfileCompany;
  let fixture: ComponentFixture<ProfileCompany>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProfileCompany]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ProfileCompany);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
