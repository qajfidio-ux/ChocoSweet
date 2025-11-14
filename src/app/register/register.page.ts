import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';  // Import ngModel
import { IonicModule } from '@ionic/angular';  // Import Ionic components
import { AuthService } from '../services/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-register',
  templateUrl: './register.page.html',
  styleUrls: ['./register.page.scss'],
  standalone: true, // Standalone component flag
  imports: [
    CommonModule,   // Essential for Angular built-in directives like ngIf, ngFor
    FormsModule,    // For ngModel to work in Ionic forms
    IonicModule,    // For ion-* components like ion-card, ion-input, ion-button
  ],
})
export class RegisterPage {
  name = '';
  email = '';
  contactNumber = '';
  password = '';
  confirmPassword = '';
  selectedFile: File | null = null;
  selectedImage: string | ArrayBuffer | null = null;
  loading = false;

  constructor(private authService: AuthService, private router: Router) {}

  // Trigger file input click
  triggerFileInput() {
    const fileInput = document.getElementById('fileUpload') as HTMLInputElement;
    fileInput.click();
  }

  // Handle file selection & preview
  onFileSelected(event: any) {
    const file = event.target.files[0];
    if (!file) return;

    this.selectedFile = file;

    const reader = new FileReader();
    reader.onload = () => this.selectedImage = reader.result;
    reader.readAsDataURL(file);
  }

  async onRegister() {
    if (this.password !== this.confirmPassword) {
      alert('Passwords do not match!');
      return;
    }

    try {
      this.loading = true;
      await this.authService.register(this.email, this.password, this.name, this.selectedFile, this.contactNumber);
      alert('Registration successful!');
      this.router.navigate(['/login']);
    } catch (error: any) {
      alert('Error: ' + error.message);
    } finally {
      this.loading = false;
    }
  }

  goToLogin() {
    this.router.navigate(['/login']);
  }
}
