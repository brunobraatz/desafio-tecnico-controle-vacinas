import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { IonContent, IonCard, IonCardContent } from '@ionic/angular/standalone';
import { DataService } from 'src/app/services/data.service';

@Component({
  selector: 'app-familia-detalhe',
  templateUrl: './familia-detalhe.page.html',
  styleUrls: ['./familia-detalhe.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    IonContent,
    IonCard,
    IonCardContent
  ]
})
export class FamiliaDetalhePage {

  familia: any;

  constructor(
    private dataService: DataService,
    private router: Router) {
    const nav = this.router.getCurrentNavigation();
    this.familia = nav?.extras?.state?.['familia'];
  }
 
abrirCrianca(crianca: any) {

  this.router.navigate(['/crianca-detalhe'], {
    state: {
      crianca
    }
  });
}

getStatusCrianca(filho: any): string {
  return this.dataService.getStatusCrianca(filho.vacinas);
}
}