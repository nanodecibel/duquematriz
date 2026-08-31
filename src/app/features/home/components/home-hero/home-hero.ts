import { Component, OnInit, OnDestroy, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-home-hero',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './home-hero.html',
  styleUrl: './home-hero.scss'
})
export class HomeHero implements OnInit, OnDestroy {
  images: string[] = [
    'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/home-page/hero1.jpg',
    'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/home-page/hero2.png',
    'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/home-page/hero3.jpg',
    'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/home-page/hero4.jpg',
    'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/home-page/hero5.jpg',
    'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/home-page/hero6.jpg',
    'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/home-page/hero7.jpg'

  ];

  currentSlide: number = 0;
  private intervalId: any;
  
  // Lógica de la palabra animada
  words: string[] = ['ALMACENAJE', 'EXHIBICIÓN', 'METALMECÁNICA'];
  currentWordIndex: number = 0;
  isChanging: boolean = false;
  private wordIntervalId: any;

  constructor(private cdr: ChangeDetectorRef) {}

  ngOnInit(): void {
    this.startAutoPlay();
    this.startWordAnimation();
  }

  startAutoPlay(): void {
    this.stopAutoPlay();
    this.intervalId = setInterval(() => {
      this.nextSlide();
    }, 4000);
  }

  startWordAnimation(): void {
    this.wordIntervalId = setInterval(() => {
      this.isChanging = true; // Inicia desvanecimiento
      this.cdr.detectChanges();

      setTimeout(() => {
        this.currentWordIndex = (this.currentWordIndex + 1) % this.words.length;
        this.isChanging = false; // Aparece nueva palabra
        this.cdr.detectChanges();
      }, 500); // Duración de la transición de salida
    }, 3000); // Cambia cada 3 segundos
  }

  stopAutoPlay(): void {
    if (this.intervalId) clearInterval(this.intervalId);
    if (this.wordIntervalId) clearInterval(this.wordIntervalId);
  }

  nextSlide(): void {
    this.currentSlide = (this.currentSlide + 1) % this.images.length;
    this.cdr.detectChanges();
  }

  setSlide(index: number): void {
    this.currentSlide = index;
    this.startAutoPlay();
  }

  ngOnDestroy(): void {
    this.stopAutoPlay();
  }
}