import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { Product, Subfamily } from '../product.model';

@Component({
  selector: 'app-product-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './product-card.html',
  styleUrls: ['./product-card.scss'],
  host: {
    'style': 'display: block; width: 100%;'
  }
})
export class ProductCard {
  @Input() product?: Product;
  @Input() subfamily?: Subfamily;
  @Input() accentColor: string = '#f26a28';
  @Input() buttonText?: string;

  @Output() cardClick = new EventEmitter<void>();

  constructor(private router: Router) {}

  get itemData() {
    return {
      name: this.product?.name || this.subfamily?.name || '',
      desc: this.product?.desc || this.subfamily?.desc || '',
      image: this.product?.image || this.subfamily?.image || '',
      id: this.product?.id || this.subfamily?.id || ''
    };
  }

  get actionText(): string {
    if (this.buttonText) return this.buttonText;
    return this.subfamily ? 'VER PRODUCTOS' : 'VER DETALLES';
  }

  onCardClick(event: MouseEvent) {
    if (this.subfamily) {
      event.preventDefault();
      this.cardClick.emit();
    } else if (this.product) {
      // Navegación dinámica limpia a /products/:id
      this.router.navigate(['/products', this.product.id]);
    }
  }
}