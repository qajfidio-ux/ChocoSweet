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
  profile1 = {
    name: 'Danielle Raven V. Garcia',
    title: 'Frontend Developer',
    email: 'qdrvgarcia@tip.edu.ph',
    phone: '+63 987 654 3210',
    location: 'Quezon City, Philippines',
    image: 'assets/images/raven.jpg',
    summary:
      'To seek an opportunity in life where I can apply my skills and abilities and advance professionally as an IT professional while being resourceful, imaginative, and adaptable. As an active member, I hope to provide significant assets to your renowned organization, work in a dynamic professional atmosphere with a developing company, and use my creativity and new thinking to benefit both the organization and myself.',
    skills: [
      'HTML',
      'CSS',
      'JavaScript',
      'PHP & MySQL',
      'Ionic & Angular',
      'UI/UX Design',
      'Problem Solving'
    ],
    education: [
      {
        school: 'Technological Institute of the Philippines',
        degree: 'BS Information Technology',
        year: '2025'
      }
    ],
    experience: [
      {
        company: 'Cisco Networking Academy',
        role: 'Trainee',
        duration: '2025',
        details:
          'Completed the “Introduction to Cybersecurity” certification course.'
      }
    ]
  };

  profile2 = {
    name: 'Allyssa Jane F. Idio',
    title: 'Backend Developer',
    email: 'qajfidio@tip.edu.oh',
    phone: '+63 999 765 3495',
    location: 'Marikina City, Philippines',
    image: 'assets/images/ally.jpg',
    summary:
      'IT Student seeking an internship or entry-level position to apply technical skills in software development, networking, and database management while contributing to innovative projects and gaining hands-on experience in the technology industry',
    skills: ['HTML & CSS', 'Oracle SQL', 'C++', 'Javascript', 'Ionic Angular'],
    education: [
      {
        school: 'Technological Institue of the Philippines',
        degree: 'BS Information Technology',
        year: '2023 - Present'
      }
    ],
    experience: [
      {
        company: 'Oracle MYSQL',
        role: 'Trainee',
        duration: '2025',
        details:
          'Oracle SQL about AI integraded.'
      }
    ]
  };
}
