import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ApiService } from '../../services/api.service';
import { CommonModule } from '@angular/common';
import { MatCard } from '@angular/material/card';
import { MatError, MatFormField, MatHint, MatLabel, MatFormFieldModule } from '@angular/material/form-field';
import { MatOption } from '@angular/material/autocomplete';

@Component({
 selector: 'app-seller',
 templateUrl: './seller.html',
 styleUrl:'./seller.scss',
 imports: [ReactiveFormsModule, CommonModule, MatFormFieldModule]
})
export class SellerComponent implements OnInit {
 productForm!: FormGroup;
 categories = ['Clothing', 'Food', 'Cosmetics'];
 uploadedImagePath = '';
 uploadInProgress = false;
 constructor(private fb: FormBuilder, private api: ApiService) {}
 ngOnInit() {
   this.productForm = this.fb.group({
     name: ['', Validators.required],
     category: ['', Validators.required],
     price: ['', [Validators.required, Validators.min(1)]],
     imageUrl: ['', Validators.required],
     sellerName: ['', Validators.required]
   });
 }
 onFileSelected(event: any) {
   const file = event.target.files[0];
   if (file) {
     this.uploadInProgress = true;
     this.api.uploadImage(file).subscribe({
       next: res => {
         this.uploadedImagePath = res.filePath;
         this.productForm.patchValue({ imageUrl: this.uploadedImagePath });
         this.uploadInProgress = false;
       },
       error: () => {
         alert('Image upload failed');
         this.uploadInProgress = false;
       }
     });
   }
 }
 submitProduct() {
   if (this.productForm.valid) {
     const product = this.productForm.value;
     this.api.addProduct(product).subscribe({
       next: () => alert('Product posted successfully!'),
       error: err => alert('Error posting product: ' + err.error)
     });
   } else {
     alert('Please fill all required fields.');
   }
 }
}