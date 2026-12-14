import { Component, Inject, OnInit, PLATFORM_ID } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { RouterLink } from '@angular/router';

interface Question {
  id: number;
  text: string;
  options: string[];
  correct: number;
}

@Component({
  selector: 'app-work-with-us',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './work-with-us.html',
  styleUrl: './work-with-us.scss',
})
export class WorkWithUs implements OnInit {
  readonly hrEmail = 'rrhh@duquematriz.com.ec';
  isMobileDevice = false;

  // Banco de 10 preguntas actualizadas con la info real de la empresa
  private questionPool: Question[] = [
    {
      id: 1,
      text: '¿En qué año inició la visión de forjar el taller metal mecánico original?',
      options: ['1987', '1971', '1995', '2005'],
      correct: 1
    },
    {
      id: 2,
      text: '¿Quiénes son los fundadores y pilares de DuqueMatriz?',
      options: ['Juan Duque y Elena Franco', 'Pablo Duque y Marlene Michelena', 'Carlos Duque y Maria Feijoo', 'Pedro Duque y Ana Michelena'],
      correct: 1
    },
    {
      id: 3,
      text: '¿Cuál es la norma de calidad internacional que certifica nuestros procesos?',
      options: ['ISO 14001', 'ISO 45001', 'ISO 9001:2015', 'ISO 50001'],
      correct: 2
    },
    {
      id: 4,
      text: '¿En qué sector de Quito nació el taller original liderado por el Sr. Pablo Duque?',
      options: ['La Carolina', 'Cotocollao', 'Cumbayá', 'Bellavista Alta'],
      correct: 1
    },
    {
      id: 5,
      text: '¿Qué hito marcó la transición de taller de estantería a proveedor de soluciones de exhibición en 1995?',
      options: ['Fabricación de cajas fuertes', 'Venta de madera', 'Fabricación de góndolas para supermercado', 'Corte láser de precisión'],
      correct: 2
    },
    {
      id: 6,
      text: '¿A qué sector se trasladaron las operaciones en 2005 para ampliar la capacidad de producción?',
      options: ['Guamaní', 'El Recreo', 'Bellavista Alta', 'Calderón'],
      correct: 2
    },
    {
      id: 7,
      text: '¿Qué línea de negocio se encarga de equipar grandes centros de distribución y carga pesada?',
      options: ['Línea Retail', 'Línea Comercial', 'Línea Industrial (Racks)', 'Línea de Muebles de Oficina'],
      correct: 2
    },
    {
      id: 8,
      text: '¿Cuál de estas tecnologías se integró en 2024 para elevar los estándares de calidad?',
      options: ['Corte y soldadura láser', 'Prensas manuales', 'Pintura al duco', 'Tallado de madera'],
      correct: 0
    },
    {
      id: 9,
      text: '¿Qué pilar se especializa en muebles premium de alta gama para boutiques?',
      options: ['Línea Industrial', 'Línea Retail', 'Línea Comercial', 'Línea de Ferretería'],
      correct: 1
    },
    {
      id: 10,
      text: '¿Cuál es la misión principal de DuqueMatriz respecto a sus clientes?',
      options: ['Vender solo acero', 'Maximizar el espacio y la eficiencia', 'Reparar maquinaria antigua', 'Distribución de software logístico'],
      correct: 1
    }
  ];

  selectedQuestions: Question[] = [];
  currentStep: number = 0;
  currentQuestionIndex: number = 0;
  score: number = 0;

  constructor(@Inject(PLATFORM_ID) private platformId: Object) {}

  ngOnInit() {
    if (isPlatformBrowser(this.platformId)) {
      this.isMobileDevice = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
    }
    this.startNewQuiz();
  }

  get hrMailHref(): string {
    const subject = encodeURIComponent('Aplicación Vacante - [Tu Nombre]');
    if (this.isMobileDevice) {
      return `mailto:${this.hrEmail}?subject=${subject}`;
    }
    return `https://mail.google.com/mail/?view=cm&fs=1&to=${this.hrEmail}&su=${subject}`;
  }

  startNewQuiz() {
    this.selectedQuestions = [...this.questionPool]
      .sort(() => Math.random() - 0.5)
      .slice(0, 3);
    this.currentStep = 0;
    this.currentQuestionIndex = 0;
    this.score = 0;
  }

  beginQuiz() {
    this.currentStep = 1;
  }

  answer(optionIndex: number) {
    if (optionIndex === this.selectedQuestions[this.currentQuestionIndex].correct) {
      this.score++;
    }

    if (this.currentQuestionIndex < this.selectedQuestions.length - 1) {
      this.currentQuestionIndex++;
    } else {
      this.finishQuiz();
    }
  }

  finishQuiz() {
    this.currentStep = (this.score >= 2) ? 2 : 3;
  }
}