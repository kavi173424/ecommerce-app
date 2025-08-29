import { Component, OnInit } from '@angular/core';

import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

import { ApiService } from '../../services/api.service';
import {MatFormFieldModule} from '@angular/material/form-field'
import { Router, RouterModule } from '@angular/router';
import { MatInputModule } from '@angular/material/input';
import { MatCardModule } from '@angular/material/card';

@Component({

  selector: 'app-signup',
imports:[MatFormFieldModule,MatInputModule,MatCardModule,ReactiveFormsModule,RouterModule],
  templateUrl: './signupcomponent.html'

})

export class SignupComponent implements OnInit {

  signupForm!: FormGroup;

  constructor(

    private fb: FormBuilder,

    private api: ApiService,

    private router: Router

  ) {}

  ngOnInit(): void {

    this.signupForm = this.fb.group({

      username: ['', Validators.required],

      password: ['', Validators.required]

    });

  }

  signup(): void {
 this.api.signup(this.signupForm.value).subscribe({
   next: (res) => {
     // Show a success message to the user
     alert('Signup successful! Please login.');
     // Redirect to login page
     this.router.navigate(['/login']);
   },
   error: () => {
     alert('Signup failed');
   }
 });
}
}