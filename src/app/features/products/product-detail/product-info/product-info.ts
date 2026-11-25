import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Product } from '../../product.model';

@Component({
  selector: 'app-product-info',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './product-info.html',
  styleUrl: './product-info.scss',
})
export class ProductInfo {
  @Input() product!: Product;
  @Input() accentColor: string = '#f26a28';

  get hasSpecs(): boolean {
    const hasBasicSpecs = !!(this.product.specs && this.product.specs.length > 0);
    const hasTables = !!(this.product.specTables && this.product.specTables.length > 0);
    return hasBasicSpecs || hasTables;
  }
}