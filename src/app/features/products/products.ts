import { Component, OnInit, ViewChild, ElementRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LineSelector, ProductLine } from './line-selector/line-selector';
import { FamilyNav } from './family-nav/family-nav';
import { ProductCard } from './product-card/product-card'; 
import { CommercialSubfamilyCard } from './product-card/commercial-subfamily-card/commercial-subfamily-card';

// Importamos los modelos/interfaces centralizados
import { Family, Product, Subfamily } from './product.model'; 

// Importamos los datos de Industrial
import { INDUSTRIAL_FAMILIES, INDUSTRIAL_PRODUCTS } from './industrial-products-data'; 

// Importamos los datos de Comercial
import { COMMERCIAL_FAMILIES, COMMERCIAL_SUBFAMILIES, COMMERCIAL_PRODUCTS } from './commercial-products-data';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [CommonModule, LineSelector, FamilyNav, ProductCard, CommercialSubfamilyCard],
  templateUrl: './products.html',
  styleUrl: './products.scss'
})
export class Products implements OnInit {
  @ViewChild('target') targetSection!: ElementRef;

  // ESTADOS DE SELECCIÓN
  selectedLine: ProductLine | null = null;
  selectedFamily: Family | null = null;
  selectedSubfamily: Subfamily | null = null;

  // DATOS DE FAMILIAS
  industrialFamilies: Family[] = INDUSTRIAL_FAMILIES;
  commercialFamilies: Family[] = COMMERCIAL_FAMILIES;

  // DATOS DE SUBFAMILIAS Y PRODUCTOS
  commercialSubfamilies: Subfamily[] = COMMERCIAL_SUBFAMILIES;
  industrialProducts: Product[] = INDUSTRIAL_PRODUCTS;
  commercialProducts: Product[] = COMMERCIAL_PRODUCTS;

  // ARREGLO FILTRADO PARA INDUSTRIAL
  filteredProducts: Product[] = [];

  ngOnInit() {}

  // OBTENER FAMILIAS SEGÚN LA LÍNEA SELECCIONADA
  get currentFamilies(): Family[] {
    if (this.selectedLine?.id === 'comercial') {
      return this.commercialFamilies;
    }
    return this.industrialFamilies;
  }

// AL CAMBIAR DE LÍNEA DE NEGOCIO
  onLineSelected(line: ProductLine) {
    this.selectedLine = line;
    this.selectedFamily = null; // No forzamos ninguna familia
    this.selectedSubfamily = null;
    this.filteredProducts = [];
  }

  // AL SELECCIONAR UNA FAMILIA (desde app-family-nav)
  onFamilySelected(family: Family) {
    this.selectedFamily = family;
    this.selectedSubfamily = null;

    // Si es industrial, filtramos los productos directamente por familyId
    if (this.selectedLine?.id === 'industrial') {
      this.filteredProducts = this.industrialProducts.filter(p => p.familyId === family.id);
    }

    // Desplazamiento suave a la sección de contenido
    setTimeout(() => {
      if (this.targetSection) {
        this.targetSection.nativeElement.scrollIntoView({ 
          behavior: 'smooth', 
          block: 'start' 
        });
      }
    }, 100); 
  }

  // AL SELECCIONAR UNA SUBFAMILIA (Línea Comercial)
  selectSubfamily(subfamily: Subfamily) {
    this.selectedSubfamily = subfamily;
  }

  // GETTER: SUBFAMILIAS FILTRADAS POR LA FAMILIA COMERCIAL SELECCIONADA
  get filteredSubfamilies(): Subfamily[] {
    if (!this.selectedFamily) return [];
    return this.commercialSubfamilies.filter(s => s.familyId === this.selectedFamily?.id);
  }

  // GETTER: PRODUCTOS COMERCIALES FILTRADOS POR SUBFAMILIA SELECCIONADA
  get filteredCommercialProducts(): Product[] {
    if (!this.selectedSubfamily) return [];
    return this.commercialProducts.filter(p => p.subfamilyId === this.selectedSubfamily?.id);
  }

  // ALTERNAR APERTURA/CIERRE DE SUBFAMILIA EN LÍNEA COMERCIAL
  toggleSubfamily(subfamily: Subfamily) {
    if (this.selectedSubfamily?.id === subfamily.id) {
      this.selectedSubfamily = null; // Cierra si hace clic en la misma
    } else {
      this.selectedSubfamily = subfamily; // Abre la nueva subfamilia
    }
  }
}