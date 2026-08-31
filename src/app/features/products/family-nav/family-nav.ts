import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';

export interface Family {
  id: string;
  name: string;
  icon: string;
}

@Component({
  selector: 'app-family-nav',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './family-nav.html',
  styleUrl: './family-nav.scss',
})
export class FamilyNav {
  @Input() accentColor: string = '#f26a28'; 
  @Output() familySelected = new EventEmitter<Family>();

  selectedFamilyId: string = '';
  isExpanded: boolean = false;

  families: Family[] = [
    { id: 'rack-selectivo-pesado', name: 'Rack Selectivo Pesado', icon: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/family-nav/rack-selectivo-pesado.png' },
    { id: 'rack-selectivo-liviano', name: 'Rack Selectivo Liviano', icon: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/family-nav/rack-selectiuvo-liviano.png' },
    { id: 'rack-drive-in', name: 'Rack Drive In', icon: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/family-nav/rack-drive-in.png' },
    { id: 'rack-dinamico', name: 'Rack Dinámico', icon: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/family-nav/rack-dinamico.png' },
    { id: 'rack-cantilever', name: 'Rack Cantiléver', icon: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/family-nav/rack-cantilever.png' },
    { id: 'rack-automatizado', name: 'Rack Automatizado', icon: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/family-nav/rack-automatizado.png' },
    { id: 'estanterias-metalicas', name: 'Estanterías Metálicas', icon: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/family-nav/estanterias-metalicas.png' },
    { id: 'mezanine-entrepisos', name: 'Mezanine y Entrepisos', icon: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/family-nav/mezanine-entrepisos.png' },
    { id: 'estaciones-trabajo', name: 'Estaciones de Trabajo', icon: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/family-nav/estaciones-de-trabajo.png' },
    { id: 'accesorios', name: 'Accesorios', icon: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/family-nav/accesorios.png' }
  ];

  selectFamily(family: Family) {
    this.selectedFamilyId = family.id;
    this.familySelected.emit(family);
  }

  toggleExpand() {
    this.isExpanded = !this.isExpanded;
  }
}