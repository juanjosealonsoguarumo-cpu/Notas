import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-boton',
  templateUrl: './boton.component.html',
  styleUrls: ['./boton.component.scss']
})
export class BotonComponent {

  @Input() texto: string = '';

  @Output() accion = new EventEmitter<void>();

  ejecutarAccion() {
    this.accion.emit();
  }

}