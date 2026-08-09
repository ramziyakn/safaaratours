import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Navbar } from './core/navbar/navbar';
import { Footer } from './core/footer/footer';
import { FormsModule } from '@angular/forms';
@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Navbar, Footer, FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  protected readonly title = signal('safaaratours');

  showWhatsappChat = false;

  whatsappMessage = '';

  toggleWhatsappChat(): void {
    this.showWhatsappChat = !this.showWhatsappChat;
  }

  closeWhatsappChat(): void {
    this.showWhatsappChat = false;
  }

  sendWhatsApp(): void {
    const phoneNumber = '917902835185';

    const message =
      this.whatsappMessage.trim() ||
      'Hi Safara Tours, I would like to know more about your tour packages.';

    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

    window.open(whatsappUrl, '_blank');
  }
}
