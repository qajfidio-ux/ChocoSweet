import { Component, OnInit } from '@angular/core';
import { IonicModule, AlertController } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { Auth, onAuthStateChanged, User } from '@angular/fire/auth';
import { AuthService } from 'src/app/services/auth.service';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [IonicModule, CommonModule],
  templateUrl: './profile.page.html',
  styleUrls: ['./profile.page.scss'],
})
export class ProfilePage implements OnInit {
  user: User | null = null;         // Firebase Auth user
  userData: any = null;             // Firestore user data
  loading = true;

  constructor(
    private auth: Auth,
    private authService: AuthService,
    private router: Router,
    private alertCtrl: AlertController
  ) {}

  ngOnInit() {
    // Listen for the current logged-in user
    onAuthStateChanged(this.auth, async (user) => {
      this.user = user;
      if (user) {
        // Fetch user details from Firestore
        this.userData = await this.authService.getUserProfile(user.uid);
      }
      this.loading = false;
    });
  }

  // ✅ Logout confirmation + redirect
  async logout() {
    const alert = await this.alertCtrl.create({
      header: 'Logout',
      message: 'Are you sure you want to log out?',
      buttons: [
        { text: 'Cancel', role: 'cancel' },
        {
          text: 'Logout',
          handler: async () => {
            await this.authService.logout();
            this.router.navigate(['/login']);
          },
        },
      ],
    });
    await alert.present();
  }

  goToLogin() {
    this.router.navigate(['/login']);
  }
}
