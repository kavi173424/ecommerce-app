import { Component, OnInit } from '@angular/core';
import { ApiService } from '../../services/api.service';
import { CartItem } from '../../models/cart-item.model';
import { CommonModule, CurrencyPipe } from '@angular/common';
import { RouterModule } from '@angular/router';
import { Router } from '@angular/router';
@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CurrencyPipe, CommonModule, RouterModule],
  templateUrl: './cart.html',
  styleUrl:'./cart.scss'
})
export class CartComponent implements OnInit {
  cart: CartItem[] = [];
  subtotal = 0;

  constructor(private api: ApiService,private router:Router) {}

  ngOnInit() {
    this.loadCart();
  }

  loadCart() {
    const userId = localStorage.getItem('userId');
    if (!userId) return;

    this.api.getCart(+userId).subscribe(res => {
      this.cart = res;
      this.subtotal = res.reduce(
        (s, i) => s + ((i.product?.price ?? 0) * i.quantity),
        0
      );
    });
  }

  increment(item: CartItem) {
    item.quantity++;
    this.api.addToCart(item).subscribe(() => this.loadCart());
  }

  decrement(item: CartItem) {
    if (item.quantity > 1) {
      item.quantity--;
      this.api.addToCart(item).subscribe(() => this.loadCart());
    }
  }

  remove(item: CartItem) {
    this.api.removeFromCart(item).subscribe(() => this.loadCart());
  }
  
  clearcart(){
    const itemstoremove=[...this.cart];
    itemstoremove.forEach(item=>{
      this.remove(item);
    })
    this.router.navigate(['/payment'])
  }
  
}

