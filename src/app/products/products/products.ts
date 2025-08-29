import { Component, OnInit } from '@angular/core';
import { ApiService } from '../../services/api.service';
import { CommonModule } from '@angular/common';
import { Product } from '../../models/product.model';
import { MatCard, MatCardModule } from "@angular/material/card";


@Component({ selector: 'app-products', templateUrl: './products.html',styleUrl:'./products.scss',
imports: [MatCard, CommonModule, MatCardModule,CommonModule] })

export class ProductsComponent implements OnInit {

     categories = ['Clothing', 'Food', 'Cosmetics'];
 activeCategory = 'Clothing';
 products: Product[] = [];
 constructor(private api: ApiService) {}
 ngOnInit() {
   this.loadProducts();
 }
 loadProducts() {
   this.api.getProducts(this.activeCategory).subscribe(
     products => this.products = products,
     error => console.error('Error loading products', error)
   );
 }
 
 selectCategory(category: string) {
   this.activeCategory = category;
   this.loadProducts();
 }
 addToCart(product: Product) {
   const userId = localStorage.getItem('userId');
   if (!userId) {
     alert('Please login first!');
     return;
   }
   this.api.addToCart({ userId: +userId, productId: product.id, quantity: 1 }).subscribe(() => {
     alert('Added to cart');
   });
 }
}