import {
  Component,
  OnInit,
  AfterViewInit,
  OnDestroy,
  ChangeDetectorRef,
  ViewChildren,
  QueryList,
  ElementRef,
  Inject,
  PLATFORM_ID
} from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-home-hero',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './home-hero.html',
  styleUrl: './home-hero.scss'
})
export class HomeHero implements OnInit, AfterViewInit, OnDestroy {
  @ViewChildren('bgVideo') bgVideosRef?: QueryList<ElementRef<HTMLVideoElement>>;

  // Reemplaza estas URLs con los enlaces directos de tus 2 videos en Cloudflare R2
  videos: string[] = [
    'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/home-page/heroVid1.mp4',
    'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/home-page/heroVid2.mp4'
  ];

  posterUrl: string = 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/home-page/hero1.jpg';
  currentVideoIndex: number = 0;

  // Lógica de la palabra animada
  words: string[] = ['ALMACENAJE', 'EXHIBICIÓN', 'RETAIL', 'METALMECÁNICA'];
  currentWordIndex: number = 0;
  isChanging: boolean = false;
  private wordIntervalId: any;
  private wordTimeoutId: any;

  constructor(
    private cdr: ChangeDetectorRef,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {}

  ngOnInit(): void {
    if (isPlatformBrowser(this.platformId)) {
      this.startWordAnimation();
    }
  }

  ngAfterViewInit(): void {
    if (isPlatformBrowser(this.platformId)) {
      this.playVideoAtIndex(0);
    }
  }

  onVideoEnded(endedIndex: number): void {
    if (endedIndex !== this.currentVideoIndex) return;

    const nextIndex = (this.currentVideoIndex + 1) % this.videos.length;
    this.currentVideoIndex = nextIndex;
    this.cdr.detectChanges();
    this.playVideoAtIndex(nextIndex);
  }

  private playVideoAtIndex(index: number): void {
    const videoElements = this.bgVideosRef?.toArray();
    if (!videoElements || !videoElements[index]) return;

    const targetVideo = videoElements[index].nativeElement;
    targetVideo.muted = true;
    targetVideo.currentTime = 0;
    targetVideo.play().catch(() => {
      // Fallback silencioso si el navegador restringe autoplay
    });
  }

  startWordAnimation(): void {
    this.wordIntervalId = setInterval(() => {
      this.isChanging = true;
      this.cdr.detectChanges();

      this.wordTimeoutId = setTimeout(() => {
        this.currentWordIndex = (this.currentWordIndex + 1) % this.words.length;
        this.isChanging = false;
        this.cdr.detectChanges();
      }, 500);
    }, 3000);
  }

  ngOnDestroy(): void {
    if (this.wordIntervalId) clearInterval(this.wordIntervalId);
    if (this.wordTimeoutId) clearTimeout(this.wordTimeoutId);
  }
}