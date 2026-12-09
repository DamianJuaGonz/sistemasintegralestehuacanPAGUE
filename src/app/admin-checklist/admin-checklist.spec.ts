import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AdminChecklist } from './admin-checklist';

describe('AdminChecklist', () => {
  let component: AdminChecklist;
  let fixture: ComponentFixture<AdminChecklist>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AdminChecklist],
    }).compileComponents();

    fixture = TestBed.createComponent(AdminChecklist);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
