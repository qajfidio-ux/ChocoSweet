import { Component, OnInit, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { CartService, CartItem } from 'src/app/services/cart.service';
import { AlertController, IonicModule, NavController } from '@ionic/angular';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-cart',
  templateUrl: './cart.page.html',
  styleUrls: ['./cart.page.scss'],
  standalone: true,
  imports: [CommonModule, IonicModule,],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class CartPage implements OnInit {
  cartItems: CartItem[] = [];
  total = 0;

  constructor(
    private cartService: CartService,
    private alertCtrl: AlertController,
    private navCtrl: NavController
  ) {}

  ngOnInit() {
    this.cartService.cartItems$.subscribe(items => {
      this.cartItems = items;
      this.total = this.cartService.getTotal();
    });
  }

  async removeItem(item: CartItem) {
    const alert = await this.alertCtrl.create({
      header: 'Remove Item',
      message: `Are you sure you want to remove <b>${item.title}</b> from your cart?`,
      buttons: [
        { text: 'Cancel', role: 'cancel' },
        {
          text: 'Remove',
          handler: () => this.cartService.removeFromCart(item.id),
        },
      ],
    });

    await alert.present();
  }

  clearCart() {
    this.cartService.clearCart();
  }

  checkout() {
    this.navCtrl.navigateForward('/receipt');
  }
}
