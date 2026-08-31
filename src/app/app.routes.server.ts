import { RenderMode, ServerRoute } from '@angular/ssr';
import { INDUSTRIAL_PRODUCTS } from './features/products/industrial-products-data';
// Importa aquí tu data de proyectos si la tienes en otro archivo
// import { PROJECTS_DATA } from './features/projects/projects-data';

export const serverRoutes: ServerRoute[] = [
  {
    path: 'products/:id',
    renderMode: RenderMode.Prerender,
    getPrerenderParams: async () => {
      return INDUSTRIAL_PRODUCTS.map(product => ({
        id: product.id
      }));
    }
  },
  {
    path: 'projects/:id',
    renderMode: RenderMode.Prerender,
    // Es OBLIGATORIO definir esto si la ruta es Prerender
    getPrerenderParams: async () => {
      // Si tienes un array de proyectos, úsalo aquí igual que con productos
      // Por ahora, retorno un array vacío o con tus IDs de proyectos conocidos
      return [
        { id: 'proyecto-1' }, 
        { id: 'proyecto-2' }
      ];
    }
  },
  {
    path: '**',
    renderMode: RenderMode.Prerender,
  },
];