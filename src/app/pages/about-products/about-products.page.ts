import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';

@Component({
  selector: 'app-about-products',
  templateUrl: './about-products.page.html',
  styleUrls: ['./about-products.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    IonicModule
  ]
})
export class AboutProductsPage {

  // Example of products array with image and other properties
  products = [
    { 
      name: 'Product 1', 
      description: 'This is the first product', 
      price: 100, 
      image: 'assets/images/product1.jpg' 
    },
    { 
      name: 'Product 2', 
      description: 'This is the second product', 
      price: 150, 
      image: 'assets/images/product2.jpg' 
    }
  ];

  // Add to Cart method (currently logs to console)
  addToCart(product: any) {
    console.log('Added to cart:', product);
  }
}
