import { Component } from '@angular/core';

interface Nota {
  texto: string;
  importante: boolean;
}

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {

  nuevaNota: string = '';

  notas: Nota[] = [];

  agregarNota() {

    if (this.nuevaNota.trim() === '') {
      return;
    }

    this.notas.push({
      texto: this.nuevaNota,
      importante: false
    });

    this.ordenarNotas();

    this.nuevaNota = '';
  }

  marcarImportante(nota: Nota) {
    nota.importante = !nota.importante;
    this.ordenarNotas();
  }

  eliminarNota(index: number) {
    this.notas.splice(index, 1);
  }

  ordenarNotas() {
    this.notas.sort((a, b) => Number(b.importante) - Number(a.importante));
  }

}