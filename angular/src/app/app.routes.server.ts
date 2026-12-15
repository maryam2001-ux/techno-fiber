import { RenderMode, ServerRoute, PrerenderFallback } from '@angular/ssr';
import { catalog } from './features/products/data/products.data';

export const serverRoutes: ServerRoute[] = [
  { path: '', renderMode: RenderMode.Prerender },
  { path: 'products', renderMode: RenderMode.Prerender },
  { path: 'about', renderMode: RenderMode.Prerender },
  {
    path: 'products/:category/:item',
    renderMode: RenderMode.Prerender,
    fallback: PrerenderFallback.None,
    async getPrerenderParams() {
      return Object.entries(catalog).flatMap(([category, items]) =>
        items.map(({ slug }) => ({ category, item: slug })),
      );
    },
  },
  {
    path: 'products/:category',
    renderMode: RenderMode.Prerender,
    fallback: PrerenderFallback.None,
    async getPrerenderParams() {
      return Object.keys(catalog).map(category => ({ category }));
    },
  },
  { path: '404', renderMode: RenderMode.Prerender },
  { path: '**', renderMode: RenderMode.Client },
];
