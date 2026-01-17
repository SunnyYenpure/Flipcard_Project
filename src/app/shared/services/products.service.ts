import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { environment } from 'src/environments/environment';
import { Iproducts } from '../models/product';

@Injectable({
  providedIn: 'root'
})
export class ProductsService {
BASE_URL = environment.BASE_URL;
  productArr: any;
  constructor(private _http:HttpClient) { }

  fetchproducts(): Observable<Iproducts[]> {
  return this._http.get<Iproducts[]>(`${this.BASE_URL}/products`);
}

// fetchproduct(id: string): Observable<Iproducts> {
//     let findobj = this.productArr.find((f: { id: string; }) => f.id === id) as Iproducts;
//     return of(findobj);
//   }

fetchProductById(id: string): Observable<any> {
  return this._http.get<any>(`${this.BASE_URL}/products/${id}`);
}


}
