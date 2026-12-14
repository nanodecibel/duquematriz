import {
  Component,
  Input,
  CUSTOM_ELEMENTS_SCHEMA,
  OnChanges,
  SimpleChanges,
  ViewChild,
  ElementRef,
  HostListener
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
  @Input() accentColor: string = '#f26a28';
  @ViewChild('viewerWrapper') viewerWrapper?: ElementRef<HTMLDivElement>;

  showFull = false;
  isModelReady = false;
  isFullscreen = false;
  loadProgress = 0;

  /** 🔥 clave: src reactivo real */
  currentSrc = '';

  get hasLoadStates(): boolean {
    return Boolean(
      this.viewerData?.empty &&
      this.viewerData?.full &&
      this.viewerData.empty.trim() !== this.viewerData.full.trim()
    );
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['viewerData'] && this.viewerData) {
      this.showFull = false;
      this.setModelSrc();
    }
  }

  toggleView(): void {
    if (!this.hasLoadStates) return;
    this.showFull = !this.showFull;
    this.setModelSrc();
  }

  async toggleFullscreen(): Promise<void> {
    const el = this.viewerWrapper?.nativeElement as (HTMLDivElement & {
      webkitRequestFullscreen?: () => Promise<void>;
    }) | undefined;

    if (!el) return;

    const doc = document as Document & {
      webkitFullscreenElement?: Element | null;
      webkitExitFullscreen?: () => Promise<void>;
    };

    const activeFullscreenEl = document.fullscreenElement || doc.webkitFullscreenElement;

    try {
      if (!activeFullscreenEl && !this.isFullscreen) {
        if (el.requestFullscreen) {
          await el.requestFullscreen();
        } else if (el.webkitRequestFullscreen) {
          await el.webkitRequestFullscreen();
        }
        this.isFullscreen = true;
      } else {
        if (document.exitFullscreen && document.fullscreenElement) {
          await document.exitFullscreen();
        } else if (doc.webkitExitFullscreen && doc.webkitFullscreenElement) {
          await doc.webkitExitFullscreen();
        }
        this.isFullscreen = false;
      }
    } catch {
      // Fallback visual CSS si el navegador bloquea la API nativa (ej. iOS Safari)
      this.isFullscreen = !this.isFullscreen;
    }
  }

  @HostListener('document:fullscreenchange')
  @HostListener('document:webkitfullscreenchange')
  onFullscreenChange(): void {
    const doc = document as Document & { webkitFullscreenElement?: Element | null };
    this.isFullscreen = Boolean(document.fullscreenElement || doc.webkitFullscreenElement);
  }

  @HostListener('document:keydown.escape')
  onEscapeKey(): void {
    if (this.isFullscreen) {
      this.isFullscreen = false;
    }
  }

  /** 🔥 FORZAMOS cambio real */
  private setModelSrc(): void {
    if (!this.viewerData) return;

    this.isModelReady = false;
    this.loadProgress = 0;

    const baseSrc = (this.hasLoadStates && this.showFull)
      ? this.viewerData.full
      : this.viewerData.empty;

    // 🔥 Cache-busting para Cloudflare (MUY IMPORTANTE)
    this.currentSrc = `${baseSrc}?v=${Date.now()}`;
  }

  handleProgress(event: Event): void {
    const progress = (event as CustomEvent<{ totalProgress: number }>).detail?.totalProgress ?? 0;
    const pct = Math.min(100, Math.max(0, Math.round(progress * 100)));
    if (pct >= this.loadProgress) {
      this.loadProgress = pct;
    }
  }

  handleLoad(): void {
    this.loadProgress = 100;
    this.isModelReady = true;
  }

  handleError(event: any): void {
    console.error('Error cargando modelo 3D:', event);
  }
}