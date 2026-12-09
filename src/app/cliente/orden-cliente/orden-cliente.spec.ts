import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OrdenCliente } from './orden-cliente';

describe('OrdenCliente', () => {
  let component: OrdenCliente;
  let fixture: ComponentFixture<OrdenCliente>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [OrdenCliente],
    }).compileComponents();

    fixture = TestBed.createComponent(OrdenCliente);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
