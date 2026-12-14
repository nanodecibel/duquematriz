import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';

export interface ProductLine {
  id: string;
  name: string;
  color: string;
  image: string;
}

@Component({
  selector: 'app-line-selector',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './line-selector.html',
  styleUrl: './line-selector.scss'
})
export class LineSelector {
  @Input() selectedId: string = '';
  @Output() lineSelected = new EventEmitter<ProductLine>();

  // Orden corregido: Industrial -> Comercial -> Retail
  lines: ProductLine[] = [
    { 
      id: 'industrial', 
      name: 'INDUSTRIAL', 
      color: '#f26a28', 
      image: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/line-selector/industrial.jpg' 
    },
    { 
      id: 'comercial', 
      name: 'COMERCIAL', 
      color: '#1750a0', 
      image: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/line-selector/comercial1.jpg' 
    },
    { 
      id: 'retail', 
      name: 'RETAIL', 
      color: '#76b82a', 
      image: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/line-selector/retail.jpg' 
    }
  ];

  selectLine(line: ProductLine) {
    this.selectedId = line.id;
    this.lineSelected.emit(line);
  }
}