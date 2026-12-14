import { Component, OnInit, ElementRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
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
  subfamilyStack: Subfamily[] = [];

  industrialFamilies: Family[] = INDUSTRIAL_FAMILIES;
  commercialFamilies: Family[] = COMMERCIAL_FAMILIES;

  commercialSubfamilies: Subfamily[] = COMMERCIAL_SUBFAMILIES;
  industrialProducts: Product[] = INDUSTRIAL_PRODUCTS;
  commercialProducts: Product[] = COMMERCIAL_PRODUCTS;

  filteredProducts: Product[] = [];

  private readonly availableLines: ProductLine[] = [
    {
      id: 'industrial',
      name: 'INDUSTRIAL',
      color: '#f26a28',
      image: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/line-selector/industrial.jpg'
    },
    {
      id: 'comercial',
      name: 'COMERCIAL',
      color: '#1750a0',
      image: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/line-selector/comercial.jpg'
    },
    {
      id: 'retail',
      name: 'RETAIL',
      color: '#76b82a',
      image: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/line-selector/retail.jpg'
    }
  ];

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private hostRef: ElementRef<HTMLElement>
  ) {}

  ngOnInit() {
    this.route.queryParamMap.subscribe(params => {
      const lineId = params.get('line');
      const familyId = params.get('family');
      const subfamilyId = params.get('subfamily');

      if (!lineId) return;

      const foundLine = this.availableLines.find(l => l.id === lineId);
      if (!foundLine) return;

      this.selectedLine = foundLine;
      this.selectedFamily = null;
      this.subfamilyStack = [];
      this.filteredProducts = [];

      if (familyId) {
        const familiesList = lineId === 'comercial' ? this.commercialFamilies : this.industrialFamilies;
        const foundFamily = familiesList.find(f => f.id === familyId);

        if (foundFamily) {
          this.selectedFamily = foundFamily;

          if (lineId === 'industrial') {
            this.filteredProducts = this.industrialProducts.filter(p => p.familyId === foundFamily.id);
          } else if (lineId === 'comercial' && subfamilyId) {
            this.restoreCommercialSubfamily(subfamilyId);
          }
        }
      }
    });
  }

  private restoreCommercialSubfamily(targetSubfamilyId: string) {
    const chain: Subfamily[] = [];
    let current = this.commercialSubfamilies.find(s => s.id === targetSubfamilyId);

    while (current) {
      chain.unshift(current);
      if (current.parentId && current.parentId.trim() !== '') {
        current = this.commercialSubfamilies.find(s => s.id === current!.parentId);
      } else {
        current = undefined;
      }
    }

    if (chain.length > 0) {
      this.subfamilyStack = chain;
    }
  }

  get currentFamilies(): Family[] {
    return this.selectedLine?.id === 'comercial'
      ? this.commercialFamilies
      : this.industrialFamilies;
  }

  onLineSelected(line: ProductLine) {
    this.selectedLine = line;
    this.selectedFamily = null;
    this.subfamilyStack = [];
    this.filteredProducts = [];
    this.clearQueryParams();
    this.scrollToTop();
  }

  onFamilySelected(family: Family) {
    this.selectedFamily = family;
    this.subfamilyStack = [];

    if (this.selectedLine?.id === 'industrial') {
      this.filteredProducts = this.industrialProducts.filter(p => p.familyId === family.id);
    }

    this.clearQueryParams();
    this.scrollAfterNavigation();
  }

  get currentDrillSubfamily(): Subfamily | null {
    return this.subfamilyStack.length > 0
      ? this.subfamilyStack[this.subfamilyStack.length - 1]
      : null;
  }

  hasSubcategories(subfamily: Subfamily): boolean {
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

  enterSubfamily(subfamily: Subfamily) {
    this.subfamilyStack = [...this.subfamilyStack, subfamily];
    this.scrollAfterNavigation();
  }

  goBackSubfamily() {
    this.subfamilyStack = this.subfamilyStack.slice(0, -1);
    this.scrollAfterNavigation();
  }

  navigateToRoot() {
    this.subfamilyStack = [];
    this.scrollAfterNavigation();
  }

  jumpToBreadcrumb(index: number) {
    this.subfamilyStack = this.subfamilyStack.slice(0, index + 1);
    this.scrollAfterNavigation();
  }

  private clearQueryParams() {
    if (this.route.snapshot.queryParamMap.keys.length > 0) {
      this.router.navigate([], {
        relativeTo: this.route,
        queryParams: {},
        replaceUrl: true
      });
    }
  }

  private scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }

  private scrollAfterNavigation() {
    const isMobileOrTablet = window.innerWidth < 1024;

    if (!isMobileOrTablet) {
      this.scrollToTop();
      return;
    }

    // Esperamos un frame para que Angular renderice los nuevos cards antes de calcular su posición
    requestAnimationFrame(() => {
      const gridArea = this.hostRef.nativeElement.querySelector('.grid-area');
      if (gridArea) {
        gridArea.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  }
}