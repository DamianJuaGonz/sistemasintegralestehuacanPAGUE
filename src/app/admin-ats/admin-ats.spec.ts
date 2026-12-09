import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AdminAts } from './admin-ats';

describe('AdminAts', () => {
  let component: AdminAts;
  let fixture: ComponentFixture<AdminAts>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AdminAts],
    }).compileComponents();

    fixture = TestBed.createComponent(AdminAts);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
