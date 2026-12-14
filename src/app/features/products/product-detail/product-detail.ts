import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { Product } from '../product.model';
import { INDUSTRIAL_PRODUCTS } from '../industrial-products-data';
import { COMMERCIAL_PRODUCTS } from '../commercial-products-data';

import { Viewer3d } from './viewer3d/viewer3d';
import { ProductInfo } from './product-info/product-info';
import { ProductGallery } from './product-gallery/product-gallery';

@Component({
  selector: 'app-product-detail',
  standalone: true,
  imports: [CommonModule, Viewer3d, ProductInfo, ProductGallery],
  templateUrl: './product-detail.html',
  styleUrl: './product-detail.scss',
})
export class ProductDetail implements OnInit {
  product?: Product;
  lineId: 'industrial' | 'comercial' = 'industrial';
  accentColor: string = '#f26a28'; // Naranja industrial por defecto

  constructor(
    private route: ActivatedRoute,
    private router: Router
  ) { }

  ngOnInit(): void {
    this.route.paramMap.subscribe(params => {
      const productId = params.get('id');

      if (productId) {
        // 1. Buscar en la línea industrial
        const indProduct = INDUSTRIAL_PRODUCTS.find(p => p.id === productId);

        if (indProduct) {
          this.product = { ...indProduct };
          this.lineId = 'industrial';
          this.accentColor = '#f26a28'; // Naranja Industrial
          return;
        }

        // 2. Buscar en la línea comercial
        const comProduct = COMMERCIAL_PRODUCTS.find(p => p.id === productId);

        if (comProduct) {
          this.product = { ...comProduct };
          this.lineId = 'comercial';
          this.accentColor = '#1e40af'; // Azul Comercial
          return;
        }

        // 3. Si no existe en ninguna línea, redirigir
        this.router.navigate(['/products']);
      }
    });
  }

  goBack(): void {
    if (!this.product) {
      this.router.navigate(['/products']);
      return;
    }

    const queryParams: Record<string, string> = {
      line: this.lineId,
      family: this.product.familyId
    };

    if (this.product.subfamilyId && this.product.subfamilyId.trim() !== '') {
      queryParams['subfamily'] = this.product.subfamilyId;
    }

    this.router.navigate(['/products'], { queryParams });
  }
}