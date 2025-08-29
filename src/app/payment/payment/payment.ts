import { Component } from '@angular/core';
import { ApiService } from '../../services/api.service';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { ReactiveFormsModule } from '@angular/forms';
@Component({ selector: 'app-payment',imports:[ReactiveFormsModule,RouterModule], templateUrl: './payment.html' })
export class PaymentComponent {
   success = false;
   constructor(private api: ApiService, private router: Router) {}
   pay() {
       this.api.pay().subscribe(_ => this.success = true);
   }
   ngOnInit() { this.pay(); }
}