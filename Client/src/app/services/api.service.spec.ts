import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideStore } from '@ngrx/store';

import { ApiService } from './api.service';
import { RUNTIME_CONFIG } from '../runtime-config';

describe('ApiService', () => {
  let service: ApiService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(),
        provideStore({ Token: (state = '') => state }),
        { provide: RUNTIME_CONFIG, useValue: { apiBaseUrl: 'https://localhost:7169/api' } }
      ]
    });
    service = TestBed.inject(ApiService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
