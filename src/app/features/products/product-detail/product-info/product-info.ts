import { Component, Input, OnChanges, SimpleChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Product, ProductColor } from '../../product.model';

@Component({
  selector: 'app-product-info',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './product-info.html',
  styleUrl: './product-info.scss',
})
export class ProductInfo implements OnChanges {
  @Input() product!: Product;
  @Input() accentColor: string = '#f26a28';

  selectedColor: ProductColor | null = null;
  hoveredColor: ProductColor | null = null;

  // Familias excluidas de paleta de colores y pintura electrostática
  private readonly excludedColorFamilies = new Set(['coches-de-supermercado']);

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['product']) {
      this.selectedColor = null;
      this.hoveredColor = null;
    }
  }

  get isExcludedFromColors(): boolean {
    const family = (this.product?.familyId || '').trim().toLowerCase();
    return this.excludedColorFamilies.has(family);
  }

  get hasSpecs(): boolean {
    const hasBasicSpecs = !!(this.product.specs && this.product.specs.length > 0);
    const hasTables = !!(this.product.specTables && this.product.specTables.length > 0);
    return hasBasicSpecs || hasTables;
  }

  get hasColors(): boolean {
    if (this.isExcludedFromColors) return false;
    return !!(this.product.colors && this.product.colors.length > 0);
  }

  get activeColorName(): string {
    return this.hoveredColor?.name || this.selectedColor?.name || '';
  }

  selectColor(color: ProductColor): void {
    this.selectedColor = this.selectedColor?.hex === color.hex ? null : color;
  }

  isLightColor(hex: string): boolean {
    const clean = hex.replace('#', '');
    if (clean.length !== 6) return false;
    const r = parseInt(clean.substring(0, 2), 16);
    const g = parseInt(clean.substring(2, 4), 16);
    const b = parseInt(clean.substring(4, 6), 16);
    const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
    return luminance > 0.85;
  }
}