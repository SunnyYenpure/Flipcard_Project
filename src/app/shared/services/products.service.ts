import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';
import { Iproducts } from '../models/product';

@Injectable({
  providedIn: 'root'
})
export class ProductsService {
BASE_URL = environment.BASE_URL;
  constructor(private _http:HttpClient) { }

  fetchproducts(): Observable<Iproducts[]> {
  return this._http.get<Iproducts[]>(`${this.BASE_URL}/products`);
}


}
