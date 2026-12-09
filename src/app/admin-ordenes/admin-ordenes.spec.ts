import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AdminOrdenes } from './admin-ordenes';

describe('AdminOrdenes', () => {
  let component: AdminOrdenes;
  let fixture: ComponentFixture<AdminOrdenes>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AdminOrdenes],
    }).compileComponents();

    fixture = TestBed.createComponent(AdminOrdenes);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
