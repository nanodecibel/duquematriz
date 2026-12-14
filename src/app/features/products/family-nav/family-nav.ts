import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Family } from '../product.model';

@Component({
  selector: 'app-family-nav',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './family-nav.html',
  styleUrl: './family-nav.scss',
})
export class FamilyNav {
  // Recibe el color distintivo de la línea activa (ej. Naranja para Industrial, Azul para Comercial)
  @Input() accentColor: string = '#f26a28'; 

  // Recibe el listado de familias según la línea de negocio seleccionada
  @Input() families: Family[] = [];

  // Recibe el ID de la familia seleccionada desde el componente padre (Products)
  @Input() selectedFamilyId: string = '';

  // Emite la familia seleccionada al componente padre (Products)
  @Output() familySelected = new EventEmitter<Family>();

  isExpanded: boolean = false;

  selectFamily(family: Family) {
    this.selectedFamilyId = family.id;
    this.familySelected.emit(family);
  }

  toggleExpand() {
    this.isExpanded = !this.isExpanded;
  }
}