import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonContent, IonCard, IonCardContent, IonCardHeader, IonCardTitle } from '@ionic/angular/standalone';
import { DataService } from 'src/app/services/data.service';

@Component({
  selector: 'app-cronograma-vacinal',
  templateUrl: './cronograma-vacinacao.page.html',
  styleUrls: ['./cronograma-vacinacao.page.scss'],
  standalone: true,
  imports: [CommonModule, IonContent, IonCard, IonCardContent, IonCardHeader, IonCardTitle]
})
export class CronogramaVacinacaoPage {

  campanhas: any[] = [];

  constructor(private dataService: DataService) {}

  ngOnInit() {
    this.campanhas = this.dataService.getCampanhaVacinacao();
  }

}