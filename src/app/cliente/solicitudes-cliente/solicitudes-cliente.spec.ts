import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SolicitudesCliente } from './solicitudes-cliente';

describe('SolicitudesCliente', () => {
  let component: SolicitudesCliente;
  let fixture: ComponentFixture<SolicitudesCliente>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SolicitudesCliente],
    }).compileComponents();

    fixture = TestBed.createComponent(SolicitudesCliente);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
