import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Ilogin, Iregister } from '../models/auth';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  baseUrl: string = `https://mykart-bice.vercel.app/api`;
  constructor(private _httpservice: HttpClient) {}

  onLogin(obj: Ilogin): Observable<any> {
    return this._httpservice.post(`${this.baseUrl}/users/login`, obj);
  }

  onsignup(obj: Iregister): Observable<any> {
    return this._httpservice.post(`${this.baseUrl}/users/register`, obj);
  }

  savetoken(token: string) {
   return localStorage.setItem('token', token)!
  }
  
  
  // saveuserrole(userRole: string) {
  //   localStorage.setItem('userRole', userRole);
  // }


}
