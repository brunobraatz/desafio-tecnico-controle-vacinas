import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class DataService {

private criancas = [
  {
    id: 1,
    nome: 'João Silva',
    idade: 2,
    vacinas: [
      { nome: 'BCG', aplicada: true },
      { nome: 'Hepatite B', aplicada: true }
    ]
  },
  {
    id: 2,
    nome: 'Maria Silva',
    idade: 5,
    vacinas: [
      { nome: 'BCG', aplicada: true },
      { nome: 'Hepatite B', aplicada: true },
      { nome: 'Pentavalente', aplicada: true }
    ]
  }
];

  private campanhas = [
    { id: 1, titulo: 'Campanha contra gripe', ativa: true },
    { id: 2, titulo: 'Multivacinação infantil', ativa: true }
  ];


private vacinasPadrao = [
  { nome: 'BCG', idadeRecomendada: 'Ao nascer', isImportant: true },
  { nome: 'Hepatite B', idadeRecomendada: 'Ao nascer', isImportant: true },
  { nome: 'Pentavalente', idadeRecomendada: '2 meses', isImportant: true }
];

private campanhaVacinacao = [
  {
    nome: 'Campanha Poliomielite',
    inicio: '10/06/2026',
    fim: '30/06/2026',
    publico: 'Crianças de 1 a 4 anos',
    status: 'Ativa'
  },
  {
    nome: 'Campanha Sarampo',
    inicio: '01/07/2026',
    fim: '20/07/2026',
    publico: 'Crianças e adolescentes até 15 anos',
    status: 'Futura'
  },
  {
    nome: 'Campanha Influenza',
    inicio: '15/05/2026',
    fim: '15/06/2026',
    publico: 'Idosos, gestantes e crianças',
    status: 'Encerrada'
  }
];


private vacinasInfo = [
  {
    nome: 'BCG',
    descricao: 'Previne formas graves de tuberculose, principalmente em crianças.',
    idadeRecomendada: 'Ao nascer',
    duracao: 'Proteção prolongada (geralmente dose única)'
  },
  {
    nome: 'Hepatite B',
    descricao: 'Protege contra infecção pelo vírus da hepatite B.',
    idadeRecomendada: 'Ao nascer (primeira dose)',
    duracao: 'Esquema de 3 doses com proteção duradoura'
  },
  {
    nome: 'Pentavalente',
    descricao: 'Protege contra difteria, tétano, coqueluche, hepatite B e Hib.',
    idadeRecomendada: '2, 4 e 6 meses',
    duracao: 'Reforços ao longo da infância'
  },
  {
    nome: 'Poliomielite',
    descricao: 'Previne a paralisia infantil causada pelo poliovírus.',
    idadeRecomendada: '2, 4 e 6 meses + reforço',
    duracao: 'Proteção com doses e reforços'
  }
];

familias = [
  {
    responsavel: 'Ana Silva',
    filhos: [
      {
        id: 1,
        nome: 'João Silva',
        idade: 2,
        vacinas: [
          { nome: 'BCG', aplicada: true },
          { nome: 'Hepatite B', aplicada: true }
        ]
      },
      {
        id: 2,
        nome: 'Maria Silva',
        idade: 5,
        vacinas: [
          { nome: 'BCG', aplicada: true },
          { nome: 'Hepatite B', aplicada: true },
          { nome: 'Pentavalente', aplicada: true }
        ]
      }
    ]
  }
];

getStatusCrianca(vacinasCrianca: any[] = []) {

  const vacinas = this.getVacinasPadraoParaCrianca(vacinasCrianca);

  return vacinas.some(v => !v.aplicada)
    ? 'pendente'
    : 'em-dia';
}

getVacinasPadraoParaCrianca(vacinasDaCrianca: any[] = []) {

  return this.vacinasPadrao.map(padrao => {

    const encontrada = vacinasDaCrianca.find(vc =>
      vc.nome?.trim().toLowerCase() === padrao.nome.trim().toLowerCase()
    );

    return {
      nome: padrao.nome,
      idadeRecomendada: padrao.idadeRecomendada,
      isImportant: padrao.isImportant,
      aplicada: encontrada?.aplicada === true
    };
  });
}

getVacinasPadrao() {
  return this.vacinasPadrao;
}

getFamilias() {
  return this.familias;
}

getCriancaPorId(id: number) {
  for (let familia of this.familias) {
    const filho = familia.filhos.find(f => f.id === id);
    if (filho) return filho;
  }
  return null;
}


getCampanhaVacinacao() {
  return this.campanhaVacinacao;
}
getVacinasInfo() {
  return this.vacinasInfo;
}

getPacientes() {
  return this.criancas;
}

getPacientePorId(id: number) {
  return this.criancas.find(p => p.id === id);
}

getCampanhas() {
  return this.campanhas;
}

getVacinas() {
  return this.vacinasPadrao;
}
}