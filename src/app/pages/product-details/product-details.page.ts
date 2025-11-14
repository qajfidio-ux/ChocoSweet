import { Component, OnInit, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { IonicModule, ToastController } from '@ionic/angular';
import { ChocolateService } from 'src/app/services/chocolate.service';
import { CartService } from 'src/app/services/cart.service';
import { Chocolate } from 'src/app/models/chocolate.model';
import { AuthService } from 'src/app/services/auth.service'; // Added AuthService
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-product-details',
  standalone: true,
  templateUrl: './product-details.page.html',
  styleUrls: ['./product-details.page.scss'],
  imports: [IonicModule, CommonModule],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class ProductDetailsPage implements OnInit {

  product!: Chocolate;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private chocoService: ChocolateService,
    public cart: CartService,
    private toastCtrl: ToastController,
    private authService: AuthService // Injected AuthService
  ) {}

  ngOnInit() {
    const id = Number(this.route.snapshot.paramMap.get('id'));

    // 🟤 Try to get product from navigation state first
    const navigationState = this.router.getCurrentNavigation()?.extras.state;
    if (navigationState?.['item']) {
      this.product = navigationState['item'];
    } else {
      // 🟤 Fallback: fetch product by ID from service
      this.product = this.chocoService.getChocolateById(id);
    }
  }

  async addToCart() {
    if (!this.product) return;

    // Check if the user is logged in
    if (!this.authService.isLoggedIn()) {
      // Show a message or toast if not logged in
      const toast = await this.toastCtrl.create({
        message: 'You need to log in to add items to your cart.',
        duration: 1500,
        color: 'danger',
        position: 'top'
      });

      await toast.present();

      // Optionally, redirect them to the login page
      this.router.navigateByUrl('/login');  // Change this to your actual login route
      return;
    }

    // If logged in, proceed with adding to cart
    this.cart.addToCart(this.product);

    const toast = await this.toastCtrl.create({
      message: `${this.product.title} added to cart!`,
      duration: 1200,
      color: 'success',
      position: 'top'
    });

    await toast.present();
  }
}
