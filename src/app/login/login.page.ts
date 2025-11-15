import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule, ToastController } from '@ionic/angular';
import { Router } from '@angular/router';
import { Auth, signInWithEmailAndPassword } from '@angular/fire/auth';

@Component({
  selector: 'app-login',
  standalone: true,
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
  imports: [IonicModule, CommonModule, FormsModule,]
})
export class LoginPage {
  email = '';
  password = '';
  loading = false;

  constructor(private auth: Auth, private router: Router, private toastCtrl: ToastController) {}

  async login() {
    if (!this.email || !this.password) {
      this.showToast('Please enter email and password');
      return;
    }

    this.loading = true;
    try {
      await signInWithEmailAndPassword(this.auth, this.email, this.password);
      this.showToast('Login successful!');
      this.router.navigate(['/home']); // redirect to home
    } catch (error: any) {
      console.error(error);
      this.showToast(error.message || 'Login failed');
    } finally {
      this.loading = false;
    }
  }

  async showToast(message: string) {
    const toast = await this.toastCtrl.create({ message, duration: 2000, position: 'bottom' });
    await toast.present();
  }
  goToRegister() {
  this.router.navigate(['/register']);
}
}
