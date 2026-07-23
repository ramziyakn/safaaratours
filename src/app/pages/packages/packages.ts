import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

import { PACKAGES } from '../../data/packages.data';

@Component({
  selector: 'app-packages',
  imports: [CommonModule],
  templateUrl: './packages.html',
  styleUrl: './packages.scss',
})
export class Packages {
  packages = PACKAGES;
  expandedId: number | null = null;

  toggleCard(id: number) {
    this.expandedId = this.expandedId === id ? null : id;
  }
}
