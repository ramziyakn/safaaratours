import { Component } from '@angular/core';
import { Hero } from './hero/hero';
import { PopularDestinations } from './popular-destinations/popular-destinations';
import { FeaturedPackages } from './featured-packages/featured-packages';
import { Gallery } from './gallery/gallery';
import { Services } from './services/services';
import { SpecialOffers } from './special-offers/special-offers';
import { Testimonials } from './testimonials/testimonials';
import { WhyChooseUs } from './why-choose-us/why-choose-us';
import { Newsletter } from './newsletter/newsletter';
@Component({
  selector: 'app-home',
  imports: [
    Hero,
    WhyChooseUs,
    PopularDestinations,
    FeaturedPackages,
    Services,
    Testimonials,

    Gallery,
    Newsletter,
  ],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home {}
