import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DataService } from '../../services/data.service';

import {
  IonContent,
  IonHeader,
  IonTitle,
  IonToolbar,
  IonCard,
  IonCardTitle,
  IonCardHeader,
  IonCardContent
} from '@ionic/angular/standalone';

@Component({
  selector: 'app-vacinas-info',
  templateUrl: './vacinas-info.page.html',
  styleUrls: ['./vacinas-info.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    IonContent,
    IonHeader,
    IonTitle,
    IonToolbar,
    IonCard,
    IonCardTitle,
    IonCardHeader,
    IonCardContent
  ]
})
export class VacinasInfoPage implements OnInit {

  vacinas: any[] = [];

  constructor(private dataService: DataService) {}

  ngOnInit() {
    this.vacinas = this.dataService.getVacinas();
  }
}