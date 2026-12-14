import { Component, HostListener, Inject, OnDestroy, OnInit, PLATFORM_ID } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './footer.html',
  styleUrl: './footer.scss'
})
export class Footer implements OnInit, OnDestroy {
  readonly currentYear = new Date().getFullYear();
  readonly contactEmail = 'ventas@duquematriz.com.ec';

  isLegalModalOpen = false;
  isMobileDevice = false;
  emailCopied = false;
  private copyTimeoutId: any;

  constructor(@Inject(PLATFORM_ID) private platformId: Object) {}

  ngOnInit(): void {
    if (isPlatformBrowser(this.platformId)) {
      this.isMobileDevice = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
    }
  }

  get emailHref(): string {
    const subject = encodeURIComponent('Consulta Comercial - DuqueMatriz');
    if (this.isMobileDevice) {
      return `mailto:${this.contactEmail}?subject=${subject}`;
    }
    return `https://mail.google.com/mail/?view=cm&fs=1&to=${this.contactEmail}&su=${subject}`;
  }

  copyEmail(): void {
    if (!isPlatformBrowser(this.platformId)) return;

    navigator.clipboard?.writeText(this.contactEmail).then(() => {
      this.emailCopied = true;
      if (this.copyTimeoutId) clearTimeout(this.copyTimeoutId);
      this.copyTimeoutId = setTimeout(() => {
        this.emailCopied = false;
      }, 2200);
    });
  }

  openLegalModal(): void {
    this.isLegalModalOpen = true;
    this.toggleBodyScroll(true);
  }

  closeLegalModal(): void {
    this.isLegalModalOpen = false;
    this.toggleBodyScroll(false);
  }

  @HostListener('document:keydown.escape')
  onEscapeKey(): void {
    if (this.isLegalModalOpen) {
      this.closeLegalModal();
    }
  }

  private toggleBodyScroll(lock: boolean): void {
    if (isPlatformBrowser(this.platformId)) {
      document.body.style.overflow = lock ? 'hidden' : '';
    }
  }

  ngOnDestroy(): void {
    this.toggleBodyScroll(false);
    if (this.copyTimeoutId) clearTimeout(this.copyTimeoutId);
  }
}