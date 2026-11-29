import { Component } from '@angular/core';

@Component({
  selector: 'app-landpague1',
  imports: [],
  templateUrl: './landpague1.html',
  styleUrl: './landpague1.css',
})
export class Landpague1 {

  // NÚMERO DE WHATSAPP DE LA EMPRESA
  numeroWhatsApp = '522382281383';

  // MENSAJE PREDEFINIDO
  mensajeWhatsApp = 'Hola, me gustaría recibir información sobre sus servicios.';

  // ENLACE DIRECTO A WHATSAPP
  get enlaceWhatsApp(): string {

    return `https://wa.me/${this.numeroWhatsApp}?text=${encodeURIComponent(this.mensajeWhatsApp)}`;

  }

  // GENERACIÓN AUTOMÁTICA DEL CÓDIGO QR
  get codigoQR(): string {

    return `https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=${encodeURIComponent(this.enlaceWhatsApp)}`;

  }

}
