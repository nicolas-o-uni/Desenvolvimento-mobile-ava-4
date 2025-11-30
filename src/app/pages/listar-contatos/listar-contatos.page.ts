import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { ApiService } from 'src/app/services/api';
import { FirebaseService } from 'src/app/services/firebase';
import { RouterLink } from '@angular/router';
import { addIcons } from 'ionicons';
import { add } from 'ionicons/icons';

addIcons({ add });

@Component({
  selector: 'app-listar-contatos',
  templateUrl: './listar-contatos.page.html',
  styleUrls: ['./listar-contatos.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, RouterLink]
})
export class ListarContatosPage implements OnInit {
  private apiService = inject(ApiService);
  private firebaseService = inject(FirebaseService);
  apiUsers: any[] = [];
  firebaseContacts: any[] = [];

  ngOnInit() {
    this.apiService.getUsers().subscribe((data) => {
      this.apiUsers = data;
      console.log('Contatos API carregados:', data);
    });

    this.firebaseService.getContatos().subscribe((data) => {
      this.firebaseContacts = data;
      console.log('Contatos Firebase carregados:', data);
    });
  }
}