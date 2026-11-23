import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Family, Subfamily } from '../product.model';

@Component({
  selector: 'app-category-breadcrumb',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './category-breadcrumb.html',
  styleUrl: './category-breadcrumb.scss',
})
export class CategoryBreadcrumb {
  @Input({ required: true }) rootFamily!: Family;
  @Input() stack: Subfamily[] = [];
  @Input() accentColor: string = '#f26a28';

  @Output() goBack = new EventEmitter<void>();
  @Output() navigateToRoot = new EventEmitter<void>();
  @Output() navigateToIndex = new EventEmitter<number>();

  onBackClick() {
    this.goBack.emit();
  }

  onRootClick() {
    this.navigateToRoot.emit();
  }

  onCrumbClick(index: number) {
    // Solo emitimos si no es el último elemento (que ya es el activo)
    if (index < this.stack.length - 1) {
      this.navigateToIndex.emit(index);
    }
  }
}