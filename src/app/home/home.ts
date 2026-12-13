import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { Aviso } from '../modelos';

@Component({
  imports: [FormsModule, RouterLink],
  selector: 'app-home',
  styleUrl: './home.css',
  templateUrl: './home.html',
})
export class Home {
  router = inject(Router);

  titulo = 'Bem-Vindos a central de desempenho profissional do squad "Garotos de programa"';
  fotoSquad = 'images/squad.jpeg';
  armasEsquerda = ['images/armas/arma-1.webp', 'images/armas/arma-2.webp', 'images/armas/arma-3.webp'];
  armasDireita = ['images/armas/arma-4.webp', 'images/armas/arma-5.webp', 'images/armas/arma-6.webp'];

  nick = '';
  idJogador: number | null = null;
  camposVazios: string[] = [];
  enviando = false;

  aviso = signal<Aviso | null>(null);
  timerAviso = 0;

  enviar() {
    this.camposVazios = [];

    if (this.nick.trim() == '') {
      this.camposVazios.push('nick');
    }
    if (this.idJogador == null) {
      this.camposVazios.push('idJogador');
    }

    if (this.camposVazios.length > 0) {
      document.getElementById(this.camposVazios[0])?.focus();
      this.mostrarAviso('Campos obrigatórios', 'Preencha o Nick e o ID do jogador.', 'erro');
      return;
    }

    this.enviando = true;
    this.mostrarAviso('Solicitação enviada', 'Os admins do squad vão analisar seu pedido.', 'sucesso');

    setTimeout(() => {
      this.router.navigate(['/obrigado'], { queryParams: { nick: this.nick.trim() } });
    }, 1800);
  }

  limparErro(campo: string) {
    this.camposVazios = this.camposVazios.filter((c) => c != campo);
  }

  mostrarAviso(titulo: string, mensagem: string, tipo: 'erro' | 'sucesso') {
    clearTimeout(this.timerAviso);
    this.aviso.set({ titulo, mensagem, tipo });
    this.timerAviso = setTimeout(() => this.fecharAviso(), 4000);
  }

  fecharAviso() {
    this.aviso.set(null);
  }
}
