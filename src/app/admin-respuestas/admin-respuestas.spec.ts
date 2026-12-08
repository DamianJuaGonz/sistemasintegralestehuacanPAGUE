import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AdminRespuestas } from './admin-respuestas';

describe('AdminRespuestas', () => {
  let component: AdminRespuestas;
  let fixture: ComponentFixture<AdminRespuestas>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AdminRespuestas],
    }).compileComponents();

    fixture = TestBed.createComponent(AdminRespuestas);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
