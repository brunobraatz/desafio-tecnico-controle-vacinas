import { Component, OnInit } from '@angular/core';
import {
  IonHeader,
  IonToolbar,
  IonTitle,
  IonCard,
  IonContent,
  IonButton,
  IonCardContent,
  IonIcon
} from '@ionic/angular/standalone';

import { Router } from '@angular/router';
import { DataService } from 'src/app/services/data.service';

import {
  peopleOutline,
  medkitOutline,
  calendarOutline,
  chevronForwardOutline
} from 'ionicons/icons';

import { addIcons } from 'ionicons';

@Component({
  selector: 'app-dashboard',
  templateUrl: 'dashboard.page.html',
  styleUrls: ['dashboard.page.scss'],
  imports: [
    IonHeader,
    IonToolbar,
    IonTitle,
    IonCard,
    IonContent,
    IonButton,
    IonCardContent,
    IonIcon
  ],
})
export class DashboardPage implements OnInit {

  totalPacientes = 0;
  pacientesEmDia = 0;
  pacientesPendentes = 0;

  constructor(
    private dataService: DataService,
    private router: Router
  ) {
    addIcons({
      peopleOutline,
      medkitOutline,
      calendarOutline,
      chevronForwardOutline
    });
  }

  ngOnInit() {
    this.carregarEstatisticas();
  }

  private carregarEstatisticas(): void {
    const pacientes = this.dataService.getPacientes();

    this.totalPacientes = pacientes.length;

    this.pacientesEmDia = pacientes.filter((p: any) =>
      p.vacinas.every((v: any) => v.vacinaAplicada)
    ).length;

    this.pacientesPendentes =
      this.totalPacientes - this.pacientesEmDia;
  }

  goToDashboard(): void {
    this.router.navigate(['/dashboard']);
  }

  goToPacientes(): void {
    this.router.navigate(['/pacientes-info']);
  }

  goToVacinas(): void {
    this.router.navigate(['/vacinas-info']);
  }

  goToCronogramaVacinacao(): void {
    this.router.navigate(['/cronograma-vacinacao']);
  }
}