import { Injectable } from '@angular/core';
import { HttpClient, HttpRequest } from '@angular/common/http';
import { Product } from '../models/product.model';
import { CartItem } from '../models/cart-item.model';
import { User } from '../models/user.model';
import { Observable, tap } from 'rxjs';
@Injectable({ providedIn: 'root' })
export class ApiService {
   private baseUrl = 'http://localhost:5177/api';
   constructor(private http: HttpClient) {}
   login(user: User) { return this.http.post<User>(`${this.baseUrl}/auth/login`, user); }
   signup(user: User) { return this.http.post<User>(`${this.baseUrl}/auth/signup`, user); }
     getProducts(category?: string): Observable<Product[]> {
       if (category)
           return this.http.get<Product[]>(`${this.baseUrl}/Product/category/${category}`);
       return this.http.get<Product[]>(`${this.baseUrl}/Product`);
   }
   getCart(userId: number) { return this.http.get<CartItem[]>(`${this.baseUrl}/cart/${userId}`); }
   addToCart(item: CartItem) { return this.http.post(`${this.baseUrl}/cart/add`, item); }
   removeFromCart(item: CartItem) { return this.http.post(`${this.baseUrl}/cart/remove`, item); }
   pay() { return this.http.post(`${this.baseUrl}/payment/pay`, {}); }
   getAllUsers() {
 return this.http.get<any[]>(this.baseUrl + '/User').pipe(
   tap(data => console.log('API response:', data))
 );
}
uploadImage(file: File) {
 const formData = new FormData();
 formData.append('file', file, file.name);
 return this.http.post<{ filePath: string }>(
   'http://localhost:5177/api/Upload/image', formData
 );
}
addProduct(product: any) {
 return this.http.post('http://localhost:5177/api/Product/add', product);
}
}
