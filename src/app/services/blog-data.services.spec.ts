import { TestBed } from '@angular/core/testing';

import { BlogDataServices } from './blog-data.services';

describe('BlogDataServices', () => {
  let service: BlogDataServices;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(BlogDataServices);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
