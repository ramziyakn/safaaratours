import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Service } from '../../../interfaces/service.interface';
import { SERVICES } from '../../../data/service.data';

import { MatExpansionModule } from '@angular/material/expansion';
import { MatButtonModule } from '@angular/material/button';
@Component({
  selector: 'app-services',
  imports: [CommonModule, RouterLink, MatExpansionModule, MatButtonModule],
  templateUrl: './services.html',
  styleUrl: './services.scss',
})
export class Services {
  services = SERVICES;
}
