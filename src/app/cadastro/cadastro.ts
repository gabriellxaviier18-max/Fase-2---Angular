import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { Aviso, Jogador } from '../modelos';

@Component({
  imports: [FormsModule, RouterLink],
  selector: 'app-cadastro',
  styleUrl: './cadastro.css',
  templateUrl: './cadastro.html',
})
export class Cadastro {
  jogadores: Jogador[] = [
    { nome: 'Gabriel', kills: 25, mortes: 14, assistencias: 3 },
    { nome: 'Guilherme', kills: 23, mortes: 14, assistencias: 7 },
    { nome: 'Ponce', kills: 18, mortes: 16, assistencias: 8 },
    { nome: 'Ruan', kills: 4, mortes: 25, assistencias: 7 }
  ];

  nome = '';
  kills: number | null = null;
  mortes: number | null = null;
  assistencias: number | null = null;

  camposVazios: string[] = [];
  novoJogador = '';

  aviso = signal<Aviso | null>(null);
  timerAviso = 0;

  adicionar() {
    this.camposVazios = [];

    if (this.nome.trim() == '') {
      this.camposVazios.push('Nome');
    }
    if (this.kills == null) {
      this.camposVazios.push('Kills');
    }
    if (this.mortes == null) {
      this.camposVazios.push('Mortes');
    }
    if (this.assistencias == null) {
      this.camposVazios.push('Assistências');
    }

    if (this.camposVazios.length > 0) {
      this.mostrarAviso('Campos obrigatórios', 'Preencha: ' + this.camposVazios.join(', ') + '.', 'erro');
      return;
    }

    if (this.kills! < 0 || this.mortes! < 0 || this.assistencias! < 0) {
      this.mostrarAviso('Valor inválido', 'Kills, mortes e assistências não podem ser negativos.', 'erro');
      return;
    }

    let jogador: Jogador = {
      nome: this.nome.trim(),
      kills: this.kills!,
      mortes: this.mortes!,
      assistencias: this.assistencias!
    };

    this.jogadores.push(jogador);
    this.novoJogador = jogador.nome;
    this.mostrarAviso('Jogador adicionado', jogador.nome + ' entrou no placar do squad.', 'sucesso');

    this.nome = '';
    this.kills = null;
    this.mortes = null;
    this.assistencias = null;
    document.getElementById('nome')?.focus();
  }

  calcularKd(jogador: Jogador) {
    if (jogador.mortes == 0) {
      return jogador.kills.toFixed(2);
    }
    return (jogador.kills / jogador.mortes).toFixed(2);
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
