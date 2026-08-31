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

  // Capturamos el viewport de las miniaturas para controlar su scroll horizontal
  @ViewChild('carouselViewport') carouselViewport!: ElementRef<HTMLDivElement>;

  currentIndex: number | null = null;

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
      this.currentIndex = (this.currentIndex + 1) % this.images.length;
    }
  }

  prevPhoto(event: Event): void {
    event.stopPropagation();
    if (this.currentIndex !== null) {
      this.currentIndex = (this.currentIndex - 1 + this.images.length) % this.images.length;
    }
  }
}