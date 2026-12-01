import { TestBed } from '@angular/core/testing';

import { ClienteAuth } from './cliente-auth';

describe('ClienteAuth', () => {
  let service: ClienteAuth;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ClienteAuth);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
