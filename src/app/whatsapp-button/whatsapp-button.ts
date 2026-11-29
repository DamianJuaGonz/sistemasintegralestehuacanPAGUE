import { Component } from '@angular/core';

@Component({
  selector: 'app-whatsapp-button',
  imports: [],
  templateUrl: './whatsapp-button.html',
  styleUrl: './whatsapp-button.css',
})
export class WhatsappButton  {
    ////////////////////////
    mostrarMensajeWhatsApp = false;
  mensajeWhatsAppCerrado = false;

  private temporizadorWhatsApp?: ReturnType<typeof setTimeout>;

  ngOnInit(): void {
    this.temporizadorWhatsApp = setTimeout(() => {
      if (!this.mensajeWhatsAppCerrado) {
        this.mostrarMensajeWhatsApp = true;
      }
    }, 3000); // 3 segundos
  }

  cerrarMensajeWhatsApp(): void {
    this.mostrarMensajeWhatsApp = false;
    this.mensajeWhatsAppCerrado = true;}
    ///(((((((88)))))))

    numeroWhatsApp = '522382281383';

get codigoQRWhatsApp(): string {
  const mensaje = 'Hola, me gustaría recibir información sobre sus créditos.';

  const enlace = `https://wa.me/${this.numeroWhatsApp}?text=${encodeURIComponent(mensaje)}`;

  return `https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=${encodeURIComponent(enlace)}`;
}
}
