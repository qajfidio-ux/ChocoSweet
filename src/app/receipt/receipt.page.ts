import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule, NavController, AlertController } from '@ionic/angular';
import { FormsModule } from '@angular/forms';
import { CartService, CartItem } from '../services/cart.service';

// 🔥 Firestore imports
import { Firestore, doc, getDoc, updateDoc } from '@angular/fire/firestore';


@Component({
  selector: 'app-receipt',
  standalone: true,
  templateUrl: './receipt.page.html',
  styleUrls: ['./receipt.page.scss'],
  imports: [CommonModule, IonicModule, FormsModule]
})
export class ReceiptPage implements OnInit {
  cartItems: CartItem[] = [];
  subtotal = 0;
  total = 0;
  paymentMethod: 'cod' | 'online' = 'cod';

  constructor(
    private cartService: CartService,
    private navCtrl: NavController,
    private alertCtrl: AlertController,
    private firestore: Firestore
  ) {}

  ngOnInit() {
    this.cartService.cartItems$.subscribe(items => {
      this.cartItems = items;
      this.calculateTotals();
    });
  }

  calculateTotals() {
    this.subtotal = this.cartService.getTotal();
    this.total = this.subtotal;
  }

  private async updateStockInFirestore() {
    for (const item of this.cartItems) {
      try {
        console.log('🟢 Updating item:', item.id, item.title);

        const productRef = doc(this.firestore, 'chocolate', String(item.id));
        const snap = await getDoc(productRef);

        if (!snap.exists()) {
          console.error(`❌ No document found for ID: ${item.id}`);
          continue;
        }

        const data: any = snap.data();
        console.log('📦 Firestore data:', data);

        const newQty = (data.quantity || 0) - item.quantity;
        console.log(`🔢 Calculated new quantity: ${newQty}`);

        await updateDoc(productRef, { quantity: newQty });
        console.log(`✅ Updated Firestore: ${item.title} newQty=${newQty}`);

        if (newQty === 0) {
          const outOfStockAlert = await this.alertCtrl.create({
            header: 'Out of Stock',
            message: `${item.title} is now out of stock.`,
            buttons: ['OK']
          });
          await outOfStockAlert.present();
        }

      } catch (err) {
        console.error('🔥 Firestore update failed for', item.title, err);
        throw err;
      }
    }
  }

  private async handleConfirmPayment() {
    try {
      const totalBeforeClear = this.total; // ✅ Save total before clearing

      await this.updateStockInFirestore();
      await this.showSuccess(totalBeforeClear); // ✅ Pass saved total
      this.cartService.clearCart(); // ✅ Clear cart AFTER showing alert
      this.navCtrl.navigateRoot('/home');
    } catch (err) {
      console.error('Error processing payment:', err);
      const errorAlert = await this.alertCtrl.create({
        header: 'Error',
        message: 'Something went wrong while processing your order. Please try again.',
        buttons: ['OK']
      });
      await errorAlert.present();
    }
  }

  async payNow() {
    if (this.cartItems.length === 0) {
      const alert = await this.alertCtrl.create({
        header: 'Cart Empty',
        message: 'You have no items to pay for.',
        buttons: ['OK']
      });
      await alert.present();
      return;
    }

    const message =
      this.paymentMethod === 'cod'
        ? `You chose Cash on Delivery. You will pay ₱${this.total} upon delivery.`
        : `You chose Online Payment. Proceed to pay ₱${this.total} now.`;

    const alert = await this.alertCtrl.create({
      header: 'Confirm Payment',
      message,
      buttons: [
        { text: 'Cancel', role: 'cancel' },
        {
          text: this.paymentMethod === 'cod' ? 'Confirm' : 'Pay Now',
          handler: () => {
            this.handleConfirmPayment();
            return true;
          }
        }
      ]
    });

    await alert.present();
  }

  private async showSuccess(totalAmount: number) {
    const ok = await this.alertCtrl.create({
      header: 'Payment Successful',
      subHeader: 'Thank you!',
      message:
        this.paymentMethod === 'cod'
          ? `Your order has been placed. Please prepare ₱${totalAmount} for delivery.`
          : `Your online payment of ₱${totalAmount} was successful.`,
      buttons: ['OK']
    });
    await ok.present();
  }
}
