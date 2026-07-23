import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Destination } from '../../interfaces/destination.interface';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-destination-card',
  imports: [CommonModule, RouterLink],
  templateUrl: './destination-card.html',
  styleUrl: './destination-card.scss',
})
export class DestinationCard {
  @Input({ required: true })
  destination!: Destination;
}
