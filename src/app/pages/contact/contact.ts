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

  sendEnquiry() {
    window.open(
      'https://docs.google.com/forms/d/e/1FAIpQLSchIknMg5TmzlxmQEtX46QYbJT_AZ6eUPKucUWL9Jg_2BxUIg/viewform?usp=dialog',
      '_blank',
    );
  }
}
