import { Component, OnInit } from '@angular/core';

import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

import { ApiService } from '../../services/api.service';

import { Router, RouterModule } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';

@Component({

  selector: 'app-logincomponent',
imports:[MatFormFieldModule,MatInputModule,MatCardModule,ReactiveFormsModule,RouterModule],
  templateUrl: './logincomponent.html',

  styleUrls: ['./logincomponent.scss']

})

export class LoginComponent implements OnInit {

  loginForm!: FormGroup;

  constructor(

    private fb: FormBuilder,

    private api: ApiService,

    private router: Router

  ) {}

  ngOnInit(): void {

    this.loginForm = this.fb.group({

      username: ['', Validators.required],

      password: ['', Validators.required]

    });

  }

// login.component.ts

onLogin(): void {

  this.api.getAllUsers().subscribe({
 next: users => {
   const foundUser = users.find(u =>
     u.username === this.loginForm.value.username &&
     u.password === this.loginForm.value.password
   );
   console.log(foundUser);
   if (foundUser) {
     localStorage.setItem('userId', foundUser.id);
     this.router.navigate(['/products']);
   } else {
     alert('Invalid credentials');
   }
 },
 error: err => {
   alert('Error fetching users');
 }
});
}
}