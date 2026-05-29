import { Component } from '@angular/core';
import { HijoComponent } from './hijo.component';

@Component({
  selector: 'app-padre',
  imports: [HijoComponent],
  templateUrl: './padre.component.html',
  styleUrl: './padre.component.css',
})
export class PadreComponent {
  valor_contador: number = 0;

  incrementar_valor() {
    this.valor_contador++;
  }

  decrementar_valor() {
    if (this.valor_contador > 0) {
      this.valor_contador--;
    } else {
      alert('Este contador solo trabaja con valores no negativos.');
    }
  }
}
