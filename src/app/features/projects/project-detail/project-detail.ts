import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-project-detail',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './project-detail.html',
  styleUrl: './project-detail.scss',
})
export class ProjectDetail implements OnInit {
  proyecto: any = null;
  showModal = false;
  currentIndex = 0;

  // Reemplaza este número con el tuyo (incluye código de país, sin el + ni espacios)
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
      equipos: ['Gondolas Bilaterales', 'Goldolas Tope', 'Vitrinas'],
      imagenes: ['https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/projects/montero-bomboli/1.jpg',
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
      descripcionLarga: 'Equipamos un nuevo local en Loja con muebles de retail de alta gama. La perfecta combinacion de metal y madera no solo aporta una estetica sofisticada, sino que garantiza la versatilidad y la resistencia necesarias para soportar cualquier tipo de carga. Un mobiliario diseñado para hacer resaltar cada producto y cautivar a los clientes durante sus compras.',
      ubicacion: 'Loja, Ecuador',
      anio: '2025',
      area: '1044 m²',
      equipos: ['Muebles Premium Retail'],
      imagenes: ['https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/projects/papeler%C3%ADa-megasantiago/1.jpg', 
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
    private router: Router
  ) { }

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    this.proyecto = this.proyectosData.find(p => p.id === id);
  }

  /**
   * Navega de regreso a la sección de proyectos
   */
  goBack(): void {
    this.router.navigate(['/projects']);
  }

  // --- MÉTODOS DE LA GALERÍA ---
  openModal(index: number) {
    this.currentIndex = index;
    this.showModal = true;
    document.body.style.overflow = 'hidden';
  }

  closeModal() {
    this.showModal = false;
    document.body.style.overflow = 'auto';
  }

  nextPhoto(e: Event) {
    e.stopPropagation();
    this.currentIndex = (this.currentIndex + 1) % this.proyecto.imagenes.length;
  }

  prevPhoto(e: Event) {
    e.stopPropagation();
    this.currentIndex = (this.currentIndex - 1 + this.proyecto.imagenes.length) % this.proyecto.imagenes.length;
  }

  // --- MÉTODO WHATSAPP ---
  contactarWhatsApp() {
    const mensaje = `Hola, me interesa cotizar un proyecto similar a: ${this.proyecto.titulo}`;
    const url = `https://wa.me/${this.WHATSAPP_NUMBER}?text=${encodeURIComponent(mensaje)}`;
    window.open(url, '_blank');
  }
}