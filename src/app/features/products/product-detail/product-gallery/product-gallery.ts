import { Component, Input, ViewChild, ElementRef } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-product-gallery',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './product-gallery.html',
  styleUrl: './product-gallery.scss',
})
export class ProductGallery {
  @Input() title: string = '';
  @Input() images: string[] = [];
  @Input() accentColor: string = '#f26a28';

  // Entradas individuales requeridas por el template de product-detail
  @Input() gallery2d: string[] = [];
  @Input() galleryReal: string[] = [];

  // Capturamos el viewport de las miniaturas para controlar su scroll horizontal
  @ViewChild('carouselViewport') carouselViewport!: ElementRef<HTMLDivElement>;

  currentIndex: number | null = null;

  // Obtiene la lista combinada si 'images' viene vacía
  get displayImages(): string[] {
    if (this.images && this.images.length > 0) {
      return this.images;
    }
    return [...(this.gallery2d || []), ...(this.galleryReal || [])];
  }

  // Lógica de scroll para las miniaturas pequeñas
  scrollTrack(direction: 'left' | 'right'): void {
    if (this.carouselViewport) {
      const viewport = this.carouselViewport.nativeElement;
      // Desplazamos un aproximado al ancho de una tarjeta de escritorio (420px)
      const scrollAmount = direction === 'left' ? -420 : 420;
      
      viewport.scrollBy({
        left: scrollAmount,
        behavior: 'smooth'
      });
    }
  }

  openLightbox(index: number): void {
    this.currentIndex = index;
    document.body.style.overflow = 'hidden';
  }

  closeLightbox(): void {
    this.currentIndex = null;
    document.body.style.overflow = 'auto';
  }

  nextPhoto(event: Event): void {
    event.stopPropagation();
    if (this.currentIndex !== null) {
      this.currentIndex = (this.currentIndex + 1) % this.displayImages.length;
    }
  }

  prevPhoto(event: Event): void {
    event.stopPropagation();
    if (this.currentIndex !== null) {
      this.currentIndex = (this.currentIndex - 1 + this.displayImages.length) % this.displayImages.length;
    }
  }
}