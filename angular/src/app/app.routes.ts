import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./shell/site-shell/site-shell.component').then(m => m.SiteShellComponent),
    children: [
      {
        path: '',
        pathMatch: 'full',
        loadComponent: () => import('./features/home/home-page/home-page.component').then(m => m.HomePageComponent),
      },
      {
        path: 'products',
        loadChildren: () => import('./features/products/products.routes').then(m => m.PRODUCTS_ROUTES),
      },
      {
        path: 'about',
        loadComponent: () => import('./features/about/about-page/about-page.component').then(m => m.AboutPageComponent),
      },
      {
        path: '404',
        loadComponent: () => import('./shared/error-pages/not-found.component').then(m => m.NotFoundComponent),
      },
      {
        path: '**',
        loadComponent: () => import('./shared/error-pages/not-found.component').then(m => m.NotFoundComponent),
      },
    ],
  },
];
