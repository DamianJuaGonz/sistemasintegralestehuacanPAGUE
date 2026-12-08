import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RespuestaCliente } from './respuesta-cliente';

describe('RespuestaCliente', () => {
  let component: RespuestaCliente;
  let fixture: ComponentFixture<RespuestaCliente>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RespuestaCliente],
    }).compileComponents();

    fixture = TestBed.createComponent(RespuestaCliente);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
