import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';

import { LoginRequest } from '../models/LoginRequest.model';
import { LoginResponse } from '../models/LoginResponse.model';
@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private apiUrl =
    'https://localhost:7018/api/Auth/login';

  constructor(private http: HttpClient) { }

  login(
    request: LoginRequest
  ): Observable<LoginResponse> {

    return this.http.post<LoginResponse>(
      this.apiUrl,
      request
    ).pipe(
      tap(response =>
{
    localStorage.setItem(
      'token',
      response.token);

    localStorage.setItem(
      'role',
      response.roles[0]);
})
    );
  }

  logout(): void
  {
    localStorage.removeItem('token');
  }

  getToken(): string | null
  {
    return localStorage.getItem('token');
  }

  isLoggedIn(): boolean
  {
    return !!localStorage.getItem('token');
  }
}