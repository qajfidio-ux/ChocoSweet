import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  IonContent,
  IonHeader,
  IonTitle,
  IonToolbar,
  IonButtons,
  IonBackButton,
  IonMenuButton,   // ✅ Add this import
  IonList,
  IonItem,
  IonLabel,
  IonInput,
  IonTextarea,
  IonButton,
  IonIcon
} from '@ionic/angular/standalone';

@Component({
  selector: 'app-contact-us',
  templateUrl: './contact-us.page.html',
  styleUrls: ['./contact-us.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    IonContent,
    IonHeader,
    IonTitle,
    IonToolbar,
    IonButtons,
    IonBackButton,
    IonMenuButton,   // ✅ Add this here too
    IonList,
    IonItem,
    IonLabel,
    IonInput,
    IonTextarea,
    IonButton,
    IonIcon
  ]
})
export class ContactUsPage implements OnInit {
  contact = {
    name: '',
    email: '',
    message: ''
  };

  constructor() {}

  ngOnInit() {}

  onSubmit() {
    console.log('Form Submitted:', this.contact);
    alert(`Thank you, ${this.contact.name}! Your message has been received.`);
    this.contact = { name: '', email: '', message: '' };
  }
}
