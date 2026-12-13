export interface Jogador {
  nome: string;
  kills: number;
  mortes: number;
  assistencias: number;
}

export interface Aviso {
  titulo: string;
  mensagem: string;
  tipo: 'erro' | 'sucesso';
}
