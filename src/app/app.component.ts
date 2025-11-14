import { Component, NgZone, OnInit } from '@angular/core';
import { IonicModule, MenuController, Platform } from '@ionic/angular';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { Auth, onAuthStateChanged, User } from '@angular/fire/auth';
import { SplashScreen } from '@capacitor/splash-screen';
import { StatusBar } from '@capacitor/status-bar';

@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  styleUrls: ['app.component.scss'],
  standalone: true,
  imports: [IonicModule, RouterModule, CommonModule],
})
export class AppComponent implements OnInit {
  user: User | null = null;

  constructor(
    private platform: Platform,
    private menuCtrl: MenuController,
    private ngZone: NgZone,
    private auth: Auth
  ) {
    this.initializeApp();
  }

  async initializeApp() {
    await this.platform.ready();

    // Hide splash screen
    try {
      await SplashScreen.hide();
    } catch (err) {
      console.warn('SplashScreen error:', err);
    }

    // Set status bar color
    try {
      await StatusBar.setBackgroundColor({ color: '#E5D3B3' });
    } catch (err) {
      console.warn('StatusBar error:', err);
    }

    // Firebase Auth Listener
    onAuthStateChanged(this.auth, (user) => {
      this.ngZone.run(() => {
        this.user = user;
      });
    });
  }

  ngOnInit() {}

  // ⭐ FIXED — reliable instant menu close
  public closeMenuNow() {
    this.menuCtrl.close('main-menu');  // No delay = works correctly
  }
}
