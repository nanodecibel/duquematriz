import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-floating-contact',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './floating-contact.html',
  styleUrl: './floating-contact.scss',
})
export class FloatingContact implements OnInit {
  mainOpen = false;
  viewWhatsapp = false;
  showTooltip = false;

  // Centralizamos los números para facilitar cambios futuros
  public readonly NUMERO_VENTAS = '593997778888';
  public readonly NUMERO_SOPORTE = '593997778885';

  ngOnInit() {
    // Aparece después de 4 segundos
    setTimeout(() => {
      if (!this.mainOpen) this.showTooltip = true;
    }, 4000);
  }

  toggleMain() {
    this.mainOpen = !this.mainOpen;
    this.showTooltip = false;
    if (!this.mainOpen) {
      setTimeout(() => this.viewWhatsapp = false, 300);
    }
  }

  toggleWhatsappView() {
    this.viewWhatsapp = true;
  }

  openWhatsapp(departamento: 'ventas' | 'soporte') {
    const numero = departamento === 'ventas' ? this.NUMERO_VENTAS : this.NUMERO_SOPORTE;
    
    // Mensajes mejorados y más persuasivos
    const texto = departamento === 'ventas' 
      ? '¡Hola! Estoy visitando su sitio web y me gustaría recibir asesoría comercial sobre sus soluciones de almacenamiento y exhibición.' 
      : 'Hola, equipo de soporte. Requiero asistencia técnica con respecto a un producto/instalación de DuqueMatriz.';
    
    window.open(`https://wa.me/${numero}?text=${encodeURIComponent(texto)}`, '_blank');
    this.toggleMain();
  }
}