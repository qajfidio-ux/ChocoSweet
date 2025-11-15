import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';

@Component({
  selector: 'app-developers',
  standalone: true,
  imports: [CommonModule, IonicModule],
  templateUrl: './developers.page.html',
  styleUrls: ['./developers.page.scss']
})
export class DevelopersPage {
  people = [
    {
      name: 'John Doe',
      role: 'Frontend Developer',
      description: 'Passionate about Angular and Ionic app development.',
      email: 'john@example.com',
      skills: 'Angular, Ionic, TypeScript',
      image: 'assets/images/raven.jpg'
    },
    {
      name: 'Jane Smith',
      role: 'Backend Developer',
      description: 'Loves working with Firebase and APIs.',
      email: 'jane@example.com',
      skills: 'Node.js, Firebase, REST APIs',
      image: 'assets/images/ally.jpg'
    },
  ];
}
