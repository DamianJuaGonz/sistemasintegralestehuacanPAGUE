import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AdminReporte } from './admin-reporte';

describe('AdminReporte', () => {
  let component: AdminReporte;
  let fixture: ComponentFixture<AdminReporte>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AdminReporte],
    }).compileComponents();

    fixture = TestBed.createComponent(AdminReporte);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
