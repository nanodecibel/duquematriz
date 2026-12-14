import { Component } from '@angular/core';
import { HomeHero } from './components/home-hero/home-hero'; 
import { HomeServices } from './components/home-services/home-services';
import { HomeCatalogPreview } from './components/home-catalog-preview/home-catalog-preview';
import { HomeCtaExplore } from './components/home-cta-explore/home-cta-explore';
import { HomeSponsors } from './components/home-sponsors/home-sponsors';
import { HomeLocations } from './components/home-locations/home-locations';

@Component({
  selector: 'app-home',
  standalone: true, 
  imports: [
    HomeHero, 
    HomeServices, 
    HomeCatalogPreview, 
    HomeCtaExplore, 
    HomeSponsors, 
    HomeLocations
  ],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home {}