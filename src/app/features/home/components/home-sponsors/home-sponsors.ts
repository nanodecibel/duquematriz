import {AfterViewInit, Component, ElementRef, Inject, NgZone, OnDestroy, PLATFORM_ID, ViewChild} from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';

export interface Sponsor {
  name: string;
  logoUrl: string;
}

interface RowScrollState {
  isDragging: boolean;
  isHovered: boolean;
  isTouching: boolean;
  startX: number;
  startScrollLeft: number;
  speed: number; // px por segundo
  pauseUntil: number;
}

@Component({
  selector: 'app-home-sponsors',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './home-sponsors.html',
  styleUrl: './home-sponsors.scss',
})
export class HomeSponsors implements AfterViewInit, OnDestroy {
  @ViewChild('topViewport') topViewportRef!: ElementRef<HTMLElement>;
  @ViewChild('bottomViewport') bottomViewportRef!: ElementRef<HTMLElement>;

  readonly sponsors: Sponsor[] = [
    { name: 'Patrocinador 1', logoUrl: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/home-page/sponsors/1.png' },
    { name: 'Patrocinador 2', logoUrl: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/home-page/sponsors/2.png' },
    { name: 'Patrocinador 3', logoUrl: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/home-page/sponsors/3.png' },
    { name: 'Patrocinador 4', logoUrl: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/home-page/sponsors/4.png' },
    { name: 'Patrocinador 5', logoUrl: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/home-page/sponsors/5.png' },
    { name: 'Patrocinador 6', logoUrl: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/home-page/sponsors/6.png' },
    { name: 'Patrocinador 7', logoUrl: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/home-page/sponsors/7.png' },
    { name: 'Patrocinador 8', logoUrl: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/home-page/sponsors/8.png' },
    { name: 'Patrocinador 9', logoUrl: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/home-page/sponsors/9.png' },
    { name: 'Patrocinador 10', logoUrl: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/home-page/sponsors/10.png' },
    { name: 'Patrocinador 11', logoUrl: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/home-page/sponsors/11.png' },
    { name: 'Patrocinador 12', logoUrl: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/home-page/sponsors/12.png' },
    { name: 'Patrocinador 13', logoUrl: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/home-page/sponsors/13.png' },
    { name: 'Patrocinador 14', logoUrl: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/home-page/sponsors/14.png' },
    { name: 'Patrocinador 15', logoUrl: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/home-page/sponsors/15.png' },
    { name: 'Patrocinador 16', logoUrl: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/home-page/sponsors/16.png' },
    { name: 'Patrocinador 17', logoUrl: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/home-page/sponsors/17.png' },
    { name: 'Patrocinador 18', logoUrl: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/home-page/sponsors/18.png' },
    { name: 'Patrocinador 19', logoUrl: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/home-page/sponsors/19.png' },
    { name: 'Patrocinador 20', logoUrl: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/home-page/sponsors/20.png' },
    { name: 'Patrocinador 21', logoUrl: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/home-page/sponsors/21.png' },
    { name: 'Patrocinador 22', logoUrl: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/home-page/sponsors/22.png' },
    { name: 'Patrocinador 23', logoUrl: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/home-page/sponsors/23.png' },
    { name: 'Patrocinador 24', logoUrl: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/home-page/sponsors/24.png' },
    { name: 'Patrocinador 25', logoUrl: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/home-page/sponsors/25.png' },
    { name: 'Patrocinador 26', logoUrl: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/home-page/sponsors/26.png' },
    { name: 'Patrocinador 27', logoUrl: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/home-page/sponsors/27.png' },
    { name: 'Patrocinador 28', logoUrl: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/home-page/sponsors/28.png' },
    { name: 'Patrocinador 29', logoUrl: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/home-page/sponsors/29.png' },
    { name: 'Patrocinador 30', logoUrl: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/home-page/sponsors/30.png' },
    { name: 'Patrocinador 31', logoUrl: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/home-page/sponsors/31.png' },
    { name: 'Patrocinador 32', logoUrl: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/home-page/sponsors/32.png' },
    { name: 'Patrocinador 33', logoUrl: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/home-page/sponsors/33.png' },
    { name: 'Patrocinador 34', logoUrl: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/home-page/sponsors/34.png' },
    { name: 'Patrocinador 35', logoUrl: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/home-page/sponsors/35.png' },
    { name: 'Patrocinador 36', logoUrl: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/home-page/sponsors/36.png' },
    { name: 'Patrocinador 37', logoUrl: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/home-page/sponsors/37.png' },
    { name: 'Patrocinador 38', logoUrl: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/home-page/sponsors/38.png' },
    { name: 'Patrocinador 39', logoUrl: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/home-page/sponsors/39.png' },
    { name: 'Patrocinador 40', logoUrl: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/home-page/sponsors/40.png' },
    { name: 'Patrocinador 41', logoUrl: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/home-page/sponsors/41.png' },
    { name: 'Patrocinador 42', logoUrl: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/home-page/sponsors/42.png' },
    { name: 'Patrocinador 43', logoUrl: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/home-page/sponsors/43.png' },
    { name: 'Patrocinador 44', logoUrl: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/home-page/sponsors/44.png' },
    { name: 'Patrocinador 45', logoUrl: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/home-page/sponsors/45.png' },
    { name: 'Patrocinador 46', logoUrl: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/home-page/sponsors/46.png' },
  ];

  private readonly midIndex = Math.ceil(this.sponsors.length / 2);
  readonly topRowSponsors: Sponsor[] = this.sponsors.slice(0, this.midIndex);
  readonly bottomRowSponsors: Sponsor[] = this.sponsors.slice(this.midIndex);

  topState: RowScrollState = {
    isDragging: false,
    isHovered: false,
    isTouching: false,
    startX: 0,
    startScrollLeft: 0,
    speed: 45, // avanza hacia la izquierda
    pauseUntil: 0,
  };

  bottomState: RowScrollState = {
    isDragging: false,
    isHovered: false,
    isTouching: false,
    startX: 0,
    startScrollLeft: 0,
    speed: -45, // avanza hacia la derecha
    pauseUntil: 0,
  };

  private rafId: number | null = null;
  private lastTime = 0;

  constructor(
    @Inject(PLATFORM_ID) private platformId: object,
    private ngZone: NgZone
  ) {}

  ngAfterViewInit(): void {
    if (!isPlatformBrowser(this.platformId)) return;

    const bottomEl = this.bottomViewportRef?.nativeElement;
    if (bottomEl) {
      bottomEl.scrollLeft = bottomEl.scrollWidth / 2;
    }

    this.ngZone.runOutsideAngular(() => {
      this.lastTime = performance.now();
      this.rafId = requestAnimationFrame(this.autoScroll);
    });
  }

  onMouseDown(event: MouseEvent, row: 'top' | 'bottom'): void {
    const el = this.getViewport(row);
    const state = this.getState(row);
    if (!el) return;

    state.isDragging = true;
    state.startX = event.pageX - el.offsetLeft;
    state.startScrollLeft = el.scrollLeft;
    event.preventDefault();
  }

  onMouseMove(event: MouseEvent, row: 'top' | 'bottom'): void {
    const el = this.getViewport(row);
    const state = this.getState(row);
    if (!el || !state.isDragging) return;

    event.preventDefault();
    const x = event.pageX - el.offsetLeft;
    const walk = (x - state.startX) * 1.4;
    el.scrollLeft = state.startScrollLeft - walk;
    this.wrapScroll(el);
  }

  onMouseUp(row: 'top' | 'bottom'): void {
    const state = this.getState(row);
    state.isDragging = false;
    state.pauseUntil = performance.now() + 1200;
  }

  onMouseLeave(row: 'top' | 'bottom'): void {
    const state = this.getState(row);
    state.isHovered = false;
    if (state.isDragging) {
      this.onMouseUp(row);
    }
  }

  onTouchEnd(row: 'top' | 'bottom'): void {
    const state = this.getState(row);
    state.isTouching = false;
    state.pauseUntil = performance.now() + 1500;
  }

  private autoScroll = (now: number): void => {
    const dt = Math.min((now - this.lastTime) / 1000, 0.05);
    this.lastTime = now;

    this.stepRow('top', now, dt);
    this.stepRow('bottom', now, dt);

    this.rafId = requestAnimationFrame(this.autoScroll);
  };

  private stepRow(row: 'top' | 'bottom', now: number, dt: number): void {
    const el = this.getViewport(row);
    const state = this.getState(row);
    if (!el) return;

    if (state.isDragging || state.isHovered || state.isTouching || now < state.pauseUntil) {
      return;
    }

    el.scrollLeft += state.speed * dt;
    this.wrapScroll(el);
  }

  private wrapScroll(el: HTMLElement): void {
    const half = el.scrollWidth / 2;
    if (half <= 0) return;
    if (el.scrollLeft >= half) {
      el.scrollLeft -= half;
    } else if (el.scrollLeft <= 0) {
      el.scrollLeft += half;
    }
  }

  private getViewport(row: 'top' | 'bottom'): HTMLElement | undefined {
    return row === 'top'
      ? this.topViewportRef?.nativeElement
      : this.bottomViewportRef?.nativeElement;
  }

  private getState(row: 'top' | 'bottom'): RowScrollState {
    return row === 'top' ? this.topState : this.bottomState;
  }

  ngOnDestroy(): void {
    if (this.rafId !== null) {
      cancelAnimationFrame(this.rafId);
    }
  }
}