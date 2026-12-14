import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { LineSelector, ProductLine } from '../products/line-selector/line-selector';

export type ProjectLineId = 'industrial' | 'comercial' | 'retail';

interface Proyecto {
  id: string;
  titulo: string;
  descripcionCorta: string;
  imagen: string;
  linea: ProjectLineId;
}

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [CommonModule, RouterLink, LineSelector],
  templateUrl: './projects.html',
  styleUrl: './projects.scss',
})
export class Projects implements OnInit {
  selectedLine: ProjectLineId | '' = '';
  accentColor: string = '#f26a28';

  proyectos: Proyecto[] = [
    {
      id: 'laboratorios-bassa',
      titulo: 'Proyecto 1',
      descripcionCorta:
        'Racks Pesados con piso metálico para optimizar el almacenamiento en altura. Incluye pasillos elevados y accesos seguros, garantizando eficiencia y seguridad en el despacho.',
      imagen: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/projects/laboratorios-bassa/1.jpg',
      linea: 'industrial',
    },
    {
      id: 'montero-bomboli',
      titulo: 'Proyecto 2',
      descripcionCorta:
        'Sistemas de exhibición y mobiliario iluminado para una experiencia de compra innovadora.',
      imagen: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/projects/montero-bomboli/1.jpg',
      linea: 'comercial',
    },
    {
      id: 'papeleria-megasantiago',
      titulo: 'Proyecto 3',
      descripcionCorta:
        'Mobiliario de alta gama en metal y madera que combina estética sofisticada con gran resistencia. Diseñado para resaltar productos y cautivar clientes.',
      imagen: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/projects/papeler%C3%ADa-megasantiago/1.jpg',
      linea: 'retail',
    },
  ];

  constructor(
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.route.queryParamMap.subscribe((params) => {
      const lineParam = params.get('line') as ProjectLineId | null;

      if (lineParam === 'industrial' || lineParam === 'comercial' || lineParam === 'retail') {
        this.selectedLine = lineParam;
        this.accentColor = this.getLineColor(lineParam);
      } else {
        this.selectedLine = '';
        this.accentColor = '#f26a28';
      }
    });
  }

  onLineSelected(line: ProductLine): void {
    const lineId = line.id as ProjectLineId;
    this.selectedLine = lineId;
    this.accentColor = line.color || this.getLineColor(lineId);

    this.router.navigate([], {
      relativeTo: this.route,
      queryParams: { line: lineId },
      queryParamsHandling: 'merge',
    });
  }

  get filteredProyectos(): Proyecto[] {
    if (!this.selectedLine) {
      return [];
    }
    return this.proyectos.filter((p) => p.linea === this.selectedLine);
  }

  get selectedLineLabel(): string {
    switch (this.selectedLine) {
      case 'industrial':
        return 'LÍNEA INDUSTRIAL';
      case 'comercial':
        return 'LÍNEA COMERCIAL';
      case 'retail':
        return 'LÍNEA RETAIL';
      default:
        return '';
    }
  }

  getLineColor(linea: string): string {
    switch (linea) {
      case 'industrial':
        return '#f26a28';
      case 'comercial':
        return '#1750a0';
      case 'retail':
        return '#76b82a';
      default:
        return '#f26a28';
    }
  }
}