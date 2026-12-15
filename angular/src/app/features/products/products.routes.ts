import { Routes } from '@angular/router';

export const PRODUCTS_ROUTES: Routes = [
  {
    path: '',
    pathMatch: 'full',
    loadComponent: () => import('./product-list/product-list.component').then(m => m.ProductListComponent),
  },
  {
    path: ':category/:item',
    loadComponent: () => import('./product-detail/product-detail.component').then(m => m.ProductDetailComponent),
  },
  {
    path: ':category',
    loadComponent: () => import('./product-list/product-list.component').then(m => m.ProductListComponent),
  },
];
