import { Component, HostListener, Inject, OnDestroy, OnInit, PLATFORM_ID } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-project-detail',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './project-detail.html',
  styleUrl: './project-detail.scss',
})
export class ProjectDetail implements OnInit, OnDestroy {
  proyecto: any = null;
  selectedImageIndex = 0;
  showModal = false;
  currentIndex = 0;

  private readonly WHATSAPP_NUMBER = '593997778888';

  private proyectosData = [
    {
      id: 'laboratorios-bassa',
      titulo: 'Proyecto 1',
      linea: 'industrial',
      color: '#f26a28',
      descripcionLarga: 'Se implementó un sistema de racks pesados con piso metálico, optimizando el almacenamiento en altura y el aprovechamiento de espacio.',
      ubicacion: 'Guayaquil, Ecuador',
      anio: '2025',
      area: '462 m²',
      equipos: ['Racks Con Pasillos Elevados', 'Piso Metálico'],
      imagenes: [
        'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/projects/laboratorios-bassa/1.jpg',
        'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/projects/laboratorios-bassa/2.jpg',
        'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/projects/laboratorios-bassa/3.jpg',
        'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/projects/laboratorios-bassa/4.jpg',
        'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/projects/laboratorios-bassa/5.jpg',
        'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/projects/laboratorios-bassa/6.jpg',
        'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/projects/laboratorios-bassa/7.jpg'
      ]
    },
    {
      id: 'montero-bomboli',
      titulo: 'Proyecto 2',
      linea: 'comercial',
      color: '#1750a0',
      descripcionLarga: 'Implementación de modernos sistemas de exhibición y muebles iluminados en un importante centro comercial de Santo Domingo, creando una experiencia de compra innovadora y atractiva para sus clientes. Todo el proyectó contó con el respaldo y calidad de Duquematriz.',
      ubicacion: 'Santo Domingo, Ecuador',
      anio: '2025',
      area: '127 m²',
      equipos: ['Góndolas Bilaterales', 'Góndolas Tope', 'Vitrinas'],
      imagenes: [
        'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/projects/montero-bomboli/1.jpg',
        'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/projects/montero-bomboli/2.jpg',
        'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/projects/montero-bomboli/3.jpg',
        'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/projects/montero-bomboli/4.jpg',
        'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/projects/montero-bomboli/5.jpg',
        'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/projects/montero-bomboli/6.jpg',
        'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/projects/montero-bomboli/7.jpg'
      ]
    },
    {
      id: 'papeleria-megasantiago',
      titulo: 'Proyecto 3',
      linea: 'retail',
      color: '#6cbc44',
      descripcionLarga: 'Equipamos un nuevo local en Loja con muebles de retail de alta gama. La perfecta combinación de metal y madera no solo aporta una estética sofisticada, sino que garantiza la versatilidad y la resistencia necesarias para soportar cualquier tipo de carga. Un mobiliario diseñado para hacer resaltar cada producto y cautivar a los clientes durante sus compras.',
      ubicacion: 'Loja, Ecuador',
      anio: '2025',
      area: '1044 m²',
      equipos: ['Muebles Premium Retail'],
      imagenes: [
        'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/projects/papeler%C3%ADa-megasantiago/1.jpg',
        'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/projects/papeler%C3%ADa-megasantiago/2.jpg',
        'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/projects/papeler%C3%ADa-megasantiago/3.jpg',
        'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/projects/papeler%C3%ADa-megasantiago/4.jpg',
        'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/projects/papeler%C3%ADa-megasantiago/5.jpg',
        'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/projects/papeler%C3%ADa-megasantiago/6.jpg',
        'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/projects/papeler%C3%ADa-megasantiago/7.jpg'
      ]
    }
  ];

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    this.proyecto = this.proyectosData.find(p => p.id === id) || null;
    this.selectedImageIndex = 0;
  }

  goBack(): void {
    if (this.proyecto?.linea) {
      this.router.navigate(['/projects'], { queryParams: { line: this.proyecto.linea } });
    } else {
      this.router.navigate(['/projects']);
    }
  }

  // --- MÉTODOS DEL VISOR PRINCIPAL ---
  selectImage(index: number): void {
    this.selectedImageIndex = index;
  }

  nextStagePhoto(e: Event): void {
    e.stopPropagation();
    if (!this.proyecto?.imagenes?.length) return;
    this.selectedImageIndex = (this.selectedImageIndex + 1) % this.proyecto.imagenes.length;
  }

  prevStagePhoto(e: Event): void {
    e.stopPropagation();
    if (!this.proyecto?.imagenes?.length) return;
    this.selectedImageIndex =
      (this.selectedImageIndex - 1 + this.proyecto.imagenes.length) % this.proyecto.imagenes.length;
  }

  // --- MÉTODOS DEL MODAL PANTALLA COMPLETA ---
  openModal(index: number): void {
    this.currentIndex = index;
    this.showModal = true;
    this.toggleBodyScroll(true);
  }

  closeModal(): void {
    this.showModal = false;
    this.toggleBodyScroll(false);
  }

  nextPhoto(e: Event): void {
    e.stopPropagation();
    this.currentIndex = (this.currentIndex + 1) % this.proyecto.imagenes.length;
  }

  prevPhoto(e: Event): void {
    e.stopPropagation();
    this.currentIndex =
      (this.currentIndex - 1 + this.proyecto.imagenes.length) % this.proyecto.imagenes.length;
  }

  @HostListener('document:keydown', ['$event'])
  onKeyDown(event: KeyboardEvent): void {
    if (!this.showModal) return;

    if (event.key === 'Escape') {
      this.closeModal();
    } else if (event.key === 'ArrowRight') {
      this.currentIndex = (this.currentIndex + 1) % this.proyecto.imagenes.length;
    } else if (event.key === 'ArrowLeft') {
      this.currentIndex =
        (this.currentIndex - 1 + this.proyecto.imagenes.length) % this.proyecto.imagenes.length;
    }
  }

  contactarWhatsApp(): void {
    if (!isPlatformBrowser(this.platformId) || !this.proyecto) return;
    const mensaje = `Hola DuqueMatriz, me interesa cotizar un proyecto similar a: ${this.proyecto.titulo} (Línea ${this.proyecto.linea}).`;
    const url = `https://wa.me/${this.WHATSAPP_NUMBER}?text=${encodeURIComponent(mensaje)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  }

  private toggleBodyScroll(lock: boolean): void {
    if (isPlatformBrowser(this.platformId)) {
      document.body.style.overflow = lock ? 'hidden' : '';
    }
  }

  ngOnDestroy(): void {
    this.toggleBodyScroll(false);
  }
}