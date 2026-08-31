import { Component, inject } from '@angular/core'; //
import { CommonModule } from '@angular/common'; //
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';

@Component({
  selector: 'app-home-locations',
  standalone: true,
  imports: [CommonModule], //
  templateUrl: './home-locations.html', //
  styleUrl: './home-locations.scss', //
})
export class HomeLocations {
  private sanitizer = inject(DomSanitizer);

  ciudadActual: 'Quito' | 'Guayaquil' = 'Quito'; //

  // Cambiamos mapUrl por un SafeResourceUrl
  ubicaciones: any = {
    Quito: {
      label: 'Quito - Ecuador', //
      mapUrl: this.sanitizer.bypassSecurityTrustResourceUrl("https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3989.809234690463!2d-78.51007152582294!3d-0.12227543545993225!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x91d5853f67c6fe93%3A0x818039c1c5bab9da!2sStorage%20System%20DUQUEMATRIZ!5e0!3m2!1ses!2sec!4v1780239913224!5m2!1ses!2sec"),
      bgImage: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/home-page/location2.jpeg' //
    },
    Guayaquil: {
      label: 'Guayaquil - Ecuador', //
      mapUrl: this.sanitizer.bypassSecurityTrustResourceUrl("https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3172.145126060339!2d-79.91279687133999!3d-2.143616527030625!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x902d6db2e8034325%3A0xda3cb6d8b81c2647!2sEdificio%20City%20Office!5e0!3m2!1ses!2sec!4v1776657807817!5m2!1ses!2sec"),
      bgImage: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/home-page/location3.avif' //
    }
  };

  cambiarCiudad(ciudad: 'Quito' | 'Guayaquil') { //
    this.ciudadActual = ciudad; //
  }
}