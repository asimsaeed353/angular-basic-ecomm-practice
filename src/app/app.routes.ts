import { Routes } from '@angular/router';
import { ProductsList } from './pages/products-list/products-list';
import { Cart } from './pages/cart/cart';

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    component: ProductsList,
    // not appRoute component cause the header is going to be the same, it's just the body which is going to be changed
  },
  {
    // cart component
    path: 'cart',
    component: Cart,
  },
];
