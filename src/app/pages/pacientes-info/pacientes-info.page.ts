import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { IonContent, IonCard, IonCardContent, IonTitle, IonHeader, IonToolbar, IonIcon } from '@ionic/angular/standalone';
import { DataService } from 'src/app/services/data.service';

@Component({
  selector: 'app-pacientes-info',
  templateUrl: './pacientes-info.page.html',
  styleUrls: ['./pacientes-info.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    IonContent,
    IonCard,
    IonCardContent,
    IonTitle, 
    IonHeader, 
    IonToolbar,
    IonIcon
  ]
})
export class PacientesInfoPage {

  familias: any[] = [];
  familiasFiltradas: any[] = [];
  searchTerm: string = '';

  constructor(
    private dataService: DataService,
    private router: Router
  ) {}

ionViewWillEnter() {
  const dados = this.dataService.getFamilias();

  this.familias = [...dados];
  this.familiasFiltradas = [...dados];
}

filtrar() {

  const termo = this.searchTerm.toLowerCase().trim();

  const dados = this.familias;

  if (!termo) {
    this.familiasFiltradas = [...dados];
    return;
  }

  this.familiasFiltradas = dados.filter(familia => {

    const matchFamilia =
      familia.responsavel.toLowerCase().includes(termo);

    const matchFilho = familia.filhos.some((filho: any) => {

      return (
        filho.nome.toLowerCase().includes(termo) ||
        filho.id?.toString().includes(termo)
      );
    });

    return matchFamilia || matchFilho;
  });
}

  abrirFamilia(familia: any) {
    this.router.navigate(['/familia-detalhe'], {
      state: { familia }
    });
  } 
getStatusFamilia(familia: any): string {

  const temPendencia = familia.filhos.some((filho: any) => {

    return this.dataService.getStatusCrianca(filho.vacinas || []) === 'pendente';
  });

  return temPendencia ? 'pendente' : 'em-dia';
}

getIniciais(nome: string): string {
  if (!nome) return '';

  return nome
    .split(' ')
    .map(n => n[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();
}
}