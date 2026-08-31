import { Component } from '@angular/core';
import { RouterLink } from '@angular/router'; // Importación vital

@Component({
  selector: 'app-home-cta-explore',
  standalone: true, // Asegúrate de que tenga esto
  imports: [RouterLink], // Agregamos RouterLink aquí
  templateUrl: './home-cta-explore.html',
  styleUrl: './home-cta-explore.scss',
})
export class HomeCtaExplore {}