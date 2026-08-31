import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

interface Proyecto {
  id: string;
  titulo: string;
  descripcionCorta: string;
  imagen: string;
  linea: 'industrial' | 'comercial' | 'retail';
}

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './projects.html',
  styleUrl: './projects.scss',
})
export class Projects {
  proyectos: Proyecto[] = [
    {
      id: 'laboratorios-bassa',
      titulo: 'Proyecto 1',
      descripcionCorta: 'Racks Pesados con piso metálico para optimizar el almacenamiento en altura. Incluye pasillos elevados y accesos seguros, garantizando eficiencia y seguridad en el despacho.',
      imagen: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/projects/laboratorios-bassa/1.jpg',
      linea: 'industrial'
    },
    {
      id: 'montero-bomboli',
      titulo: 'Proyecto 2',
      descripcionCorta: 'Sistemas de exhibición y mobiliario iluminado para una experiencia de compra innovadora.',
      imagen: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/projects/montero-bomboli/1.jpg',
      linea: 'comercial'
    },
    {
      id: 'papeleria-megasantiago',
      titulo: 'Proyecto 3',
      descripcionCorta: 'Mobiliario de alta gama en metal y madera que combina estética sofisticada con gran resistencia. Diseñado para resaltar productos y cautivar clientes.',
      imagen: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/projects/papeler%C3%ADa-megasantiago/1.jpg',
      linea: 'retail'
    },
  ];

  getBorderColor(linea: string): string {
    switch (linea) {
      case 'industrial': return '#f26a28';
      case 'comercial': return '#1750a0';
      case 'retail': return '#6cbc44';
      default: return '#ccc';
    }
  }
}