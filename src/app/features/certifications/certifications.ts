import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface DesignStandard {
  code: string;
  description: string;
  isPrimary?: boolean;
}

interface NormativeLogo {
  name: string;
  fullName: string;
  src: string;
}

@Component({
  selector: 'app-certifications',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './certifications.html',
  styleUrl: './certifications.scss',
})
export class Certifications {
  readonly standards: DesignStandard[] = [
    {
      code: 'ANSI MH16.1-2023 (RMI)',
      description: 'Especificación para el diseño, ensayo y uso de racks industriales de acero. Es nuestra norma rectora.',
      isPrimary: true,
    },
    {
      code: 'AISI S100-16 (2020)',
      description: 'Especificación norteamericana para el diseño de elementos de acero conformado en frío.',
    },
    {
      code: 'AISC 360-22',
      description: 'Especificación para el diseño de estructuras de acero laminado en caliente.',
    },
    {
      code: 'ASCE 7-22',
      description: 'Cargas mínimas de diseño para edificaciones y otras estructuras.',
    },
    {
      code: 'NEC-SE-DS',
      description: 'Norma Ecuatoriana de la Construcción, Peligro Sísmico y Diseño Sismorresistente.',
    },
    {
      code: 'NEC-SE-CG',
      description: 'Norma Ecuatoriana de la Construcción, Cargas No Sísmicas.',
    },
  ];

  // Guarda los archivos en public/ como ansi-logo.jpg, rmi-logo.jpg y nec-logo.jpg
  // o reemplaza estas rutas por sus URLs de Cloudflare R2
  readonly normativeLogos: NormativeLogo[] = [
    {
      name: 'ANSI',
      fullName: 'Approved American National Standard',
      src: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/certifications/ansi.jpg',
    },
    {
      name: 'RMI',
      fullName: 'Rack Manufacturers Institute',
      src: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/certifications/rmi.jpg',
    },
    {
      name: 'NEC',
      fullName: 'Norma Ecuatoriana de la Construcción',
      src: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/certifications/nec.jpg',
    },
  ];
}