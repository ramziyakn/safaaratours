import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { Packages } from './pages/packages/packages';
import { Destinations } from './pages/destinations/destinations';
import { About } from './pages/about/about';
import { Contact } from './pages/contact/contact';
import { Services } from './pages/services/services';

export const routes: Routes = [
  {
    path: '',
    component: Home,
  },

  {
    path: 'packages',
    component: Packages,
  },

  {
    path: 'destinations',
    component: Destinations,
  },

  {
    path: 'about',
    component: About,
  },

  {
    path: 'contact',
    component: Contact,
  },
  {
    path: 'services',
    component: Services,
  },
];
