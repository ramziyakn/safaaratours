import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-contact',
  imports: [FormsModule],
  templateUrl: './contact.html',
  styleUrl: './contact.scss',
})
export class Contact {
  name = '';
  email = '';
  phone = '';
  message = '';

  sendWhatsApp() {
    const text = `Hello Safaara Travels,

*New Travel Enquiry*

Name: ${this.name}

Email: ${this.email}

Phone: ${this.phone}

Travel Plans:
${this.message}`;

    const url = `https://wa.me/917902835185?text=${encodeURIComponent(text)}`;

    window.open(url, '_blank');
  }
}
