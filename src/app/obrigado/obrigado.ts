import { Component, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';

@Component({
  imports: [RouterLink],
  selector: 'app-obrigado',
  styleUrl: './obrigado.css',
  templateUrl: './obrigado.html',
})
export class Obrigado {
  rota = inject(ActivatedRoute);

  nick = this.rota.snapshot.queryParamMap.get('nick') ?? '';
}
