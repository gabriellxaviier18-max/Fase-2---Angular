import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  imports: [RouterLink],
  selector: 'app-estatisticas',
  styleUrl: './estatisticas.css',
  templateUrl: './estatisticas.html',
})
export class Estatisticas {
  capas = [
    'Gabriel - 55,92%',
    'Ponce - 55,71%',
    'Guilherme - 46,51%',
    'Ruan - 16,66%'
  ];

  danos = [
    'Gabriel - 8.809',
    'Guilherme - 8.645',
    'Ponce - 7.687',
    'Ruan - 3.360'
  ];

  totalPartidas = 3;
}
