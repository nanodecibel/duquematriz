import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { Product } from '../product.model';
import { INDUSTRIAL_PRODUCTS } from '../industrial-products-data';

// Subcomponentes consolidados
import { Viewer3d } from './viewer3d/viewer3d';
import { ProductInfo } from './product-info/product-info';
import { ProductGallery } from './product-gallery/product-gallery';

@Component({
  selector: 'app-product-detail',
  standalone: true,
  imports: [
    CommonModule,
    Viewer3d,
    ProductInfo,
    ProductGallery
  ],
  templateUrl: './product-detail.html',
  styleUrl: './product-detail.scss',
})
export class ProductDetail implements OnInit {
  product: Product | undefined = undefined;

  constructor(
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.route.paramMap.subscribe(params => {
      const productId = params.get('id');
      
      if (productId) {
        const foundProduct = INDUSTRIAL_PRODUCTS.find(p => p.id === productId);

        if (foundProduct) {
          // Mantenemos el spread operator {...} para forzar la detección de cambios 
          // y que el visor 3D se reinicie correctamente al navegar entre productos
          this.product = { ...foundProduct };
        } else {
          console.warn(`Producto con ID ${productId} no encontrado.`);
          this.router.navigate(['/products']);
        }
      }
    });
  }

  /**
   * Navega de regreso a la lista de productos.
   * Usamos el router directamente para evitar errores de carga de dependencias.
   */
  goBack(): void {
    this.router.navigate(['/products']);
  }
}