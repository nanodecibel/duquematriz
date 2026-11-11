import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Subfamily } from '../../product.model';

@Component({
  selector: 'app-commercial-subfamily-card',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div 
      class="commercial-card" 
      [class.active-open]="isOpen"
      [style.--accent]="accentColor" 
      (click)="onSelect()">
      
      <div class="card-image-container">
        <span class="subfamily-badge">SUBFAMILIA</span>
        <img [src]="subfamily.image" [alt]="subfamily.name" />
      </div>

      <div class="card-body">
        <h3 class="card-title">{{ subfamily.name }}</h3>
        <p class="card-desc">{{ subfamily.desc }}</p>
        
        <div class="card-action-bar">
          <button class="card-btn">
            <span>{{ isOpen ? 'Ocultar Productos' : 'Explorar Productos' }}</span>
            <i class="fa-solid" [class.fa-chevron-down]="!isOpen" [class.fa-chevron-up]="isOpen"></i>
          </button>
        </div>
      </div>
    </div>
  `,
  styles: [`
    :host {
      display: block;
      width: 100%;
    }

    $font-bebas: 'Bebas Neue', sans-serif;
    $font-roboto: 'Roboto', sans-serif;

    .commercial-card {
      background: #ffffff;
      border: 1px solid rgba(0, 0, 0, 0.08);
      border-radius: 16px;
      overflow: hidden;
      box-shadow: 0 4px 15px rgba(0, 0, 0, 0.04);
      cursor: pointer;
      display: flex;
      flex-direction: column;
      transition: all 0.3s cubic-bezier(0.25, 1, 0.5, 1);

      &:hover, &.active-open {
        border-color: var(--accent);
        box-shadow: 0 8px 20px rgba(0, 0, 0, 0.08);

        .card-btn {
          background-color: var(--accent);
          color: #ffffff;
        }
      }

      &.active-open {
        border-width: 2px;
      }
    }

    .card-image-container {
      position: relative;
      width: 100%;
      height: 200px;
      overflow: hidden;
      background-color: #f8f8f8;

      .subfamily-badge {
        position: absolute;
        top: 12px;
        left: 12px;
        background: rgba(0, 0, 0, 0.65);
        backdrop-filter: blur(4px);
        color: #ffffff;
        font-family: $font-roboto;
        font-size: 0.7rem;
        font-weight: 700;
        letter-spacing: 1px;
        padding: 4px 10px;
        border-radius: 4px;
        text-transform: uppercase;
        z-index: 2;
      }

      img {
        width: 100%;
        height: 100%;
        object-fit: cover;
      }
    }

    .card-body {
      padding: 20px;
      display: flex;
      flex-direction: column;

      .card-title {
        font-family: $font-bebas;
        font-size: 1.6rem;
        letter-spacing: 0.5px;
        color: #1a1a1a;
        margin: 0 0 6px 0;
        line-height: 1.2;
        text-transform: uppercase;
      }

      .card-desc {
        font-family: $font-roboto;
        font-size: 0.88rem;
        color: #666;
        line-height: 1.5;
        margin: 0 0 16px 0;
      }

      .card-action-bar {
        display: flex;
        align-items: center;

        .card-btn {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          background-color: #f0f4f9;
          color: #333;
          border: none;
          padding: 8px 16px;
          border-radius: 8px;
          font-family: $font-roboto;
          font-weight: 600;
          font-size: 0.85rem;
          cursor: pointer;
          transition: all 0.25s ease;

          i {
            font-size: 0.75rem;
            transition: transform 0.25s ease;
          }
        }
      }
    }
  `]
})
export class CommercialSubfamilyCard {
  @Input() subfamily!: Subfamily;
  @Input() accentColor: string = '#2b5cb7';
  @Input() isOpen: boolean = false; // <-- Indica si sus productos están desplegados abajo
  @Output() selected = new EventEmitter<Subfamily>();

  onSelect() {
    this.selected.emit(this.subfamily);
  }
}