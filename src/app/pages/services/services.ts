import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

import { MatExpansionModule } from '@angular/material/expansion';
import { MatButtonModule } from '@angular/material/button';

import { RouterLink } from '@angular/router';

import { SERVICES } from '../../data/service.data';

@Component({
  selector: 'app-services-page',
  imports: [CommonModule, MatExpansionModule, MatButtonModule, RouterLink],
  templateUrl: './services.html',
  styleUrl: './services.scss',
})
export class Services {
  services = SERVICES;
}
