import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LineSelector, ProductLine } from './line-selector/line-selector';
import { FamilyNav } from './family-nav/family-nav';
import { ProductCard } from './product-card/product-card';
import { CategoryBreadcrumb } from './category-breadcrumb/category-breadcrumb';

import { Family, Product, Subfamily } from './product.model';
import { INDUSTRIAL_FAMILIES, INDUSTRIAL_PRODUCTS } from './industrial-products-data';
import { COMMERCIAL_FAMILIES, COMMERCIAL_SUBFAMILIES, COMMERCIAL_PRODUCTS } from './commercial-products-data';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [CommonModule, LineSelector, FamilyNav, ProductCard, CategoryBreadcrumb],
  templateUrl: './products.html',
  styleUrl: './products.scss'
})
export class Products implements OnInit {
  selectedLine: ProductLine | null = null;
  selectedFamily: Family | null = null;
  selectedSubfamily: Subfamily | null = null;
  subfamilyStack: Subfamily[] = [];

  industrialFamilies: Family[] = INDUSTRIAL_FAMILIES;
  commercialFamilies: Family[] = COMMERCIAL_FAMILIES;

  commercialSubfamilies: Subfamily[] = COMMERCIAL_SUBFAMILIES;
  industrialProducts: Product[] = INDUSTRIAL_PRODUCTS;
  commercialProducts: Product[] = COMMERCIAL_PRODUCTS;

  filteredProducts: Product[] = [];

  ngOnInit() {}

  get currentFamilies(): Family[] {
    return this.selectedLine?.id === 'comercial'
      ? this.commercialFamilies
      : this.industrialFamilies;
  }

  onLineSelected(line: ProductLine) {
    this.selectedLine = line;
    this.selectedFamily = null;
    this.selectedSubfamily = null;
    this.subfamilyStack = [];
    this.filteredProducts = [];
    this.scrollToTop();
  }

  onFamilySelected(family: Family) {
    this.selectedFamily = family;
    this.selectedSubfamily = null;
    this.subfamilyStack = [];

    if (this.selectedLine?.id === 'industrial') {
      this.filteredProducts = this.industrialProducts.filter(p => p.familyId === family.id);
    }

    this.scrollToTop();
  }

  get currentDrillSubfamily(): Subfamily | null {
    return this.subfamilyStack.length > 0
      ? this.subfamilyStack[this.subfamilyStack.length - 1]
      : null;
  }

  usesDrillDown(subfamily: Subfamily): boolean {
    if (this.subfamilyStack.length > 0) {
      return true;
    }
    return this.commercialSubfamilies.some(s => s.parentId === subfamily.id);
  }

  get visibleSubfamilies(): Subfamily[] {
    if (!this.selectedFamily) return [];

    const activeParent = this.currentDrillSubfamily;
    if (activeParent) {
      return this.commercialSubfamilies.filter(s => s.parentId === activeParent.id);
    }

    return this.commercialSubfamilies.filter(
      s => s.familyId === this.selectedFamily?.id && (!s.parentId || s.parentId.trim() === '')
    );
  }

  get visibleDirectProducts(): Product[] {
    if (!this.selectedFamily) return [];

    const activeParent = this.currentDrillSubfamily;
    if (activeParent) {
      return this.commercialProducts.filter(p => p.subfamilyId === activeParent.id);
    }

    return this.commercialProducts.filter(
      p => p.familyId === this.selectedFamily?.id && (!p.subfamilyId || p.subfamilyId.trim() === '')
    );
  }

  get accordionProducts(): Product[] {
    if (!this.selectedSubfamily) return [];
    return this.commercialProducts.filter(p => p.subfamilyId === this.selectedSubfamily?.id);
  }

  onSubfamilyClick(subfamily: Subfamily) {
    if (this.usesDrillDown(subfamily)) {
      this.enterSubfamily(subfamily);
    } else {
      this.toggleSubfamily(subfamily);
    }
  }

  enterSubfamily(subfamily: Subfamily) {
    this.selectedSubfamily = null;
    this.subfamilyStack = [...this.subfamilyStack, subfamily];
    this.scrollToTop();
  }

  goBackSubfamily() {
    this.selectedSubfamily = null;
    this.subfamilyStack = this.subfamilyStack.slice(0, -1);
    this.scrollToTop();
  }

  navigateToRoot() {
    this.selectedSubfamily = null;
    this.subfamilyStack = [];
    this.scrollToTop();
  }

  jumpToBreadcrumb(index: number) {
    this.selectedSubfamily = null;
    this.subfamilyStack = this.subfamilyStack.slice(0, index + 1);
    this.scrollToTop();
  }

  toggleSubfamily(subfamily: Subfamily) {
    this.selectedSubfamily = this.selectedSubfamily?.id === subfamily.id ? null : subfamily;
  }

  private scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }
}