import {
  Component,
  Input,
  CUSTOM_ELEMENTS_SCHEMA,
  OnChanges,
  SimpleChanges
} from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-viewer3d',
  standalone: true,
  imports: [CommonModule],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  templateUrl: './viewer3d.html',
  styleUrl: './viewer3d.scss',
})
export class Viewer3d implements OnChanges {

  @Input() viewerData?: { empty: string; full: string };

  showFull = false;
  isModelReady = false;

  /** 🔥 clave: src reactivo real */
  currentSrc = '';

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['viewerData'] && this.viewerData) {
      this.showFull = false;
      this.setModelSrc();
    }
  }

  toggleView(): void {
    this.showFull = !this.showFull;
    this.setModelSrc();
  }

  /** 🔥 FORZAMOS cambio real */
  private setModelSrc(): void {
    if (!this.viewerData) return;

    this.isModelReady = false;

    const baseSrc = this.showFull
      ? this.viewerData.full
      : this.viewerData.empty;

    // 🔥 Cache-busting para Cloudflare (MUY IMPORTANTE)
    this.currentSrc = `${baseSrc}?v=${Date.now()}`;
  }

  handleLoad(): void {
    this.isModelReady = true;
  }

  handleError(event: any): void {
    console.error('Error cargando modelo 3D:', event);
  }
}