import { Component, signal } from '@angular/core';
import { Router, RouterOutlet } from '@angular/router';
import { Navbar } from "./navbar/navbar/navbar";
import { Footer } from "./footer/footer/footer";
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Navbar, Footer,CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('ecommerce-app');
   constructor(private router: Router) {}
 isAuthPage(): boolean {
   return this.router.url === '/login' || this.router.url === '/signup';
 }

}
