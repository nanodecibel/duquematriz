import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-company',
  standalone: true,
  imports: [],
  templateUrl: './company.html',
  styleUrl: './company.scss',
})
export class Company {
  isIntroExpanded = signal(false);

  toggleIntro(): void {
    this.isIntroExpanded.update((value) => !value);
  }
}