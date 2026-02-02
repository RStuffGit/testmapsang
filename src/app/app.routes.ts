import { Routes } from '@angular/router';

import { DeliveryPage } from './pages/delivery/delivery.page';
import { HomePage } from './pages/home/home.page';
import { TrackPage } from './pages/track/track.page';

export const routes: Routes = [
  {
    path: '',
    component: HomePage
  },
  {
    path: 'delivery',
    component: DeliveryPage
  },
  {
    path: 'track',
    component: TrackPage
  },
  {
    path: '**',
    redirectTo: ''
  }
];
