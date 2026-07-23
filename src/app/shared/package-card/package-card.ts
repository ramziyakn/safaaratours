import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TourPackage } from '../../interfaces/package.interface';

@Component({
  selector: 'app-package-card',
  imports: [CommonModule],
  templateUrl: './package-card.html',
  styleUrl: './package-card.scss',
})
export class PackageCard {
  @Input({ required: true })
  package!: TourPackage;
}
