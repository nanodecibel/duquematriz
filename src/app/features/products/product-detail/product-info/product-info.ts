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

  // Cambiar this.product?.specs por this.product.specs
  get hasSpecs(): boolean {
    return !!(this.product.specs && this.product.specs.length > 0);
  }
}