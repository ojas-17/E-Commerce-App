import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { User } from '../../models/user.model';
import { Store } from '@ngrx/store';
import { RUNTIME_CONFIG } from '../runtime-config';
import { inject } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  private baseUrl = inject(RUNTIME_CONFIG).apiBaseUrl;
  private access_token = "";

  constructor(private http:HttpClient, private store:Store<{Token:string}>) {
    store.select("Token").subscribe(token => {
      this.access_token = token
    })
  }

  private getHeaders():HttpHeaders {
    return new HttpHeaders({
      'Authorization': `Bearer ${this.access_token}`
    })
  }

  register(payload:any):Observable<any> {
    return this.http.post(`${this.baseUrl}/Auth/register`, payload);
  }

  login(payload:any):Observable<any> {
    return this.http.post(`${this.baseUrl}/Auth/login`, payload, {withCredentials: true});
  }

  logout():Observable<any> {
    return this.http.get(`${this.baseUrl}/Auth/logout`, {withCredentials: true});
  }

  getUser():Observable<any> {
    return this.http.get(`${this.baseUrl}/Auth/get-user`, {withCredentials: true});
  }

  updateUser(payload: any):Observable<any> {
    return this.http.put(`${this.baseUrl}/Auth/update-user`, payload, {withCredentials: true});
  }

  getAllProducts(query = "", category = "", sortBy = "", orderBy = "", page = 1):Observable<any> {
    let params = new HttpParams()

    if(query !== "") {
      params = params.set('query', query)
    }
    if(category !== "") {
      params = params.set('category', category)
    }
    if(sortBy !== "") {
      params = params.set('sortBy', sortBy)
    }
    if(orderBy !== "") {
      params = params.set('orderBy', orderBy)
    }

    // console.log(page)
    params = params.set('page', page)

    // console.log(params);
    
    return this.http.get(`${this.baseUrl}/Product`, {params, withCredentials: true});
  }

  getUserProducts(id: string, page = 1): Observable<any> {
    let params = new HttpParams().set('page', page)
    // params = params.set('page', page)

    return this.http.get(`${this.baseUrl}/Product/user-products/${id}`, {params, withCredentials: true});
  }

  addProduct(payload: any): Observable<any> {
    return this.http.post(`${this.baseUrl}/Product`, payload, {withCredentials: true});
  }

  UpdateProduct(id: string, payload: any): Observable<any> {
    return this.http.put(`${this.baseUrl}/Product/${id}`, payload, {withCredentials: true});
  }

  deleteProduct(id: string): Observable<any> {
    return this.http.delete(`${this.baseUrl}/Product/${id}`, {withCredentials: true});
  }

  getCategories():Observable<any> {
    return this.http.get(`${this.baseUrl}/Product/categories`, {withCredentials: true});
  }

  createOrder(payload:any):Observable<any> {
    return this.http.post(`${this.baseUrl}/Order`, payload, {withCredentials: true});
  }

  getAllOrders():Observable<any> {
    return this.http.get(`${this.baseUrl}/Order`, {withCredentials: true});
  }

}
