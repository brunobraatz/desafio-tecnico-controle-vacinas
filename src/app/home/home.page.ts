import { Component, OnInit } from '@angular/core';
import { IonContent, IonButton, IonIcon, IonHeader, IonToolbar, IonTitle, IonCard, IonCardContent } from '@ionic/angular/standalone';
import { Router } from '@angular/router';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  imports: [ IonContent, IonButton, IonIcon, IonHeader, IonToolbar, IonTitle,
      IonCard, IonContent, IonButton, IonCardContent],
})

export class HomePage implements OnInit {

  constructor(
    private router: Router
  ) {}

  ngOnInit() {}

  goToDashboard(): void {
    this.router.navigate(['/dashboard']);
  }

}