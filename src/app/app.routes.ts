import { Routes } from '@angular/router';
import { Home } from './features/home/home'; 
import { Company } from './features/company/company';
import { Certifications } from './features/certifications/certifications';
import { WorkWithUs } from './features/work-with-us/work-with-us';
import { Projects } from './features/projects/projects';
import { ProjectDetail } from './features/projects/project-detail/project-detail';
import { FloatingContact } from './shared/components/floating-contact/floating-contact'; 
import { Products } from './features/products/products';
import { ProductDetail } from './features/products/product-detail/product-detail';

export const routes: Routes = [
  { path: '', component: Home, pathMatch: 'full' },
  { path: 'company', component: Company },
  { path: 'certifications', component: Certifications },
  { path: 'projects', component: Projects },
  { path: 'projects/:id', component: ProjectDetail }, 
  { path: 'workWithUs', component: WorkWithUs },
  { path: 'floating-contact', component: FloatingContact },
  { path: 'products', component: Products },
  { path: 'products/:id', component: ProductDetail }, 

  { path: '**', redirectTo: '' }
];