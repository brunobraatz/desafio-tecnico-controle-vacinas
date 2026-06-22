import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { IonContent, IonCard, IonCardContent, IonHeader, IonToolbar, IonTitle } from '@ionic/angular/standalone';
import { DataService } from 'src/app/services/data.service';
@Component({
  selector: 'app-crianca-detalhe',
  templateUrl: './crianca-detalhe.page.html',
  styleUrls: ['./crianca-detalhe.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    IonContent,
    IonCard,
    IonCardContent,
    IonHeader,
    IonToolbar,
    IonTitle
  ]
})
export class CriancaDetalhePage {

crianca: any;
vacinas: any[] = [];

constructor(private dataService: DataService, private router: Router) {

  const nav = this.router.getCurrentNavigation();
  const crianca = nav?.extras?.state?.['crianca'];

  this.vacinas = this.dataService.getVacinasPadraoParaCrianca(
    crianca?.vacinas || []
  );
}

  getStatusVacina(vacina: any): string {
    return vacina.aplicada ? 'Aplicada' : 'Pendente';
  }
 
  getStatusGeral() {
  return this.vacinas.some(v => !v.aplicada)
    ? 'Pendente'
    : 'Em dia';
}
}