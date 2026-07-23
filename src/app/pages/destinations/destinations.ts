import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

import { DESTINATIONS } from '../../data/destinations.data';

@Component({
  selector: 'app-destinations',
  imports: [CommonModule],
  templateUrl: './destinations.html',
  styleUrl: './destinations.scss',
})
export class Destinations {
  destinations = DESTINATIONS;
}
