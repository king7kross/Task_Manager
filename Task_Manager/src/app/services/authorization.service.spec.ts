import { TestBed } from '@angular/core/testing';
import { AuthService } from './authorization.service';
import { provideRouter } from '@angular/router';
import { APP_BASE_HREF } from '@angular/common';

describe('AuthService', () => {
  let service: AuthService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        AuthService,
        provideRouter([]),
        { provide: APP_BASE_HREF, useValue: '/' }
      ]
    });
    service = TestBed.inject(AuthService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
