import {
  Component,
  Input,
  CUSTOM_ELEMENTS_SCHEMA,
  OnChanges,
  OnDestroy,
  SimpleChanges,
  ViewChild,
  ElementRef,
  HostListener,
  Inject,
  PLATFORM_ID
} from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';

@Component({
  selector: 'app-viewer3d',
  standalone: true,
  imports: [CommonModule],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  templateUrl: './viewer3d.html',
  styleUrl: './viewer3d.scss',
})
export class Viewer3d implements OnChanges, OnDestroy {

  @Input() viewerData?: { empty: string; full: string };
  @Input() accentColor: string = '#f26a28';
  @ViewChild('viewerWrapper') viewerWrapper?: ElementRef<HTMLDivElement>;

  showFull = false;
  isModelReady = false;
  isFullscreen = false;
  loadProgress = 0;
  loadError = false;
  retryCount = 0;

  currentSrc = '';

  private readonly maxRetries = 2;
  private readonly loadTimeoutMs = 18000;
  private timeoutId?: ReturnType<typeof setTimeout>;
  private preloadedUrls = new Set<string>();

  constructor(@Inject(PLATFORM_ID) private platformId: Object) {}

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
      this.retryCount = 0;
      this.setModelSrc(false);
    }
  }

  ngOnDestroy(): void {
    this.clearLoadTimeout();
  }

  toggleView(): void {
    if (!this.hasLoadStates) return;
    this.showFull = !this.showFull;
    this.retryCount = 0;
    this.setModelSrc(false);
  }

  retryLoad(): void {
    this.retryCount = 0;
    this.setModelSrc(true);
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

  private setModelSrc(forceBust: boolean): void {
    if (!this.viewerData) return;

    this.clearLoadTimeout();
    this.isModelReady = false;
    this.loadError = false;
    this.loadProgress = 0;

    const baseSrc = (this.hasLoadStates && this.showFull)
      ? this.viewerData.full
      : this.viewerData.empty;

    // ✅ URL limpia para aprovechar al 100% el caché del navegador y Cloudflare
    // Solo agregamos query param si es un reintento tras fallo
    this.currentSrc = forceBust
      ? `${baseSrc}${baseSrc.includes('?') ? '&' : '?'}retry=${this.retryCount || 1}`
      : baseSrc;

    this.startLoadTimeout();
  }

  private startLoadTimeout(): void {
    if (!isPlatformBrowser(this.platformId)) return;

    this.clearLoadTimeout();
    this.timeoutId = setTimeout(() => {
      if (!this.isModelReady) {
        this.handleFailure();
      }
    }, this.loadTimeoutMs);
  }

  private clearLoadTimeout(): void {
    if (this.timeoutId) {
      clearTimeout(this.timeoutId);
      this.timeoutId = undefined;
    }
  }

  private preloadOtherState(): void {
    if (!isPlatformBrowser(this.platformId) || !this.hasLoadStates || !this.viewerData) return;

    const otherSrc = this.showFull ? this.viewerData.empty : this.viewerData.full;
    if (!otherSrc || this.preloadedUrls.has(otherSrc)) return;

    this.preloadedUrls.add(otherSrc);

    // Precarga silenciosa con fetch para que quede en caché del navegador
    fetch(otherSrc, { mode: 'cors', credentials: 'omit' }).catch(() => {
      this.preloadedUrls.delete(otherSrc);
    });
  }

  handleProgress(event: Event): void {
    const progress = (event as CustomEvent<{ totalProgress: number }>).detail?.totalProgress ?? 0;
    const pct = Math.min(100, Math.max(0, Math.round(progress * 100)));
    if (pct >= this.loadProgress) {
      this.loadProgress = pct;
    }
  }

  handleLoad(): void {
    this.clearLoadTimeout();
    this.loadProgress = 100;
    this.loadError = false;
    this.isModelReady = true;

    // Cuando termina de cargar el estado actual, precargamos el otro en segundo plano
    this.preloadOtherState();
  }

  handleError(event: any): void {
    console.error('Error cargando modelo 3D:', event);
    this.handleFailure();
  }

  private handleFailure(): void {
    this.clearLoadTimeout();

    if (this.retryCount < this.maxRetries) {
      this.retryCount++;
      setTimeout(() => {
        this.setModelSrc(true);
      }, 600);
    } else {
      this.loadError = true;
    }
  }
}