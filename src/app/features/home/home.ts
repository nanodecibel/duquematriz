import { Component } from '@angular/core';
// 1. Importas el subcomponente (ajusta la ruta si es necesario)
import { HomeHero } from './components/home-hero/home-hero'; 
import { HomeServices } from './components/home-services/home-services';
import { HomeCatalogPreview } from './components/home-catalog-preview/home-catalog-preview';
import { HomeCtaExplore } from './components/home-cta-explore/home-cta-explore';
import { HomeLocations } from './components/home-locations/home-locations';

@Component({
  selector: 'app-home',
  standalone: true, 
  imports: [HomeHero, HomeServices, HomeCatalogPreview, HomeCtaExplore, HomeLocations],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home {}