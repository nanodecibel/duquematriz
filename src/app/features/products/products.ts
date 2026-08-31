import { Component, OnInit, ViewChild, ElementRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LineSelector, ProductLine } from './line-selector/line-selector';
import { FamilyNav, Family } from './family-nav/family-nav';
import { ProductCard } from './product-card/product-card'; 
import { Product } from './product.model'; 
import { INDUSTRIAL_PRODUCTS } from './industrial-products-data'; 

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [CommonModule, LineSelector, FamilyNav, ProductCard],
  templateUrl: './products.html',
  styleUrl: './products.scss'
})
export class Products implements OnInit {
  @ViewChild('target') targetSection!: ElementRef;

  selectedLine: ProductLine | null = null;
  selectedFamily: Family | null = null;
  allProducts: Product[] = INDUSTRIAL_PRODUCTS;
  filteredProducts: Product[] = [];

  ngOnInit() {}

  onLineSelected(line: ProductLine) {
    this.selectedLine = line;
    this.selectedFamily = null;
    this.filteredProducts = [];
  }

  onFamilySelected(family: Family) {
    this.selectedFamily = family;

    // Si es industrial, mantenemos el filtrado clásico de productos
    if (this.selectedLine?.id === 'industrial') {
      this.filteredProducts = this.allProducts.filter(p => p.familyId === family.id);
    }

    setTimeout(() => {
      if (this.targetSection) {
        this.targetSection.nativeElement.scrollIntoView({ 
          behavior: 'smooth', 
          block: 'start' 
        });
      }
    }, 100); 
  }
}