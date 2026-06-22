import { TestBed } from '@angular/core/testing';

import { DataServicesTs } from './data.services.ts';

describe('DataServicesTs', () => {
  let service: DataServicesTs;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(DataServicesTs);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
