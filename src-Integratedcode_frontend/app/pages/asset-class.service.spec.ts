import { TestBed } from '@angular/core/testing';

import { AssetClassService } from './asset-class.service';

describe('AssetClassService', () => {
  let service: AssetClassService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(AssetClassService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
