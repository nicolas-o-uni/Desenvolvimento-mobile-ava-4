import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { FirebaseService } from 'src/app/services/firebase';
import { Router } from '@angular/router';

@Component({
  selector: 'app-adicionar-contato',
  templateUrl: './adicionar-contato.page.html',
  styleUrls: ['./adicionar-contato.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule]
})
export class AdicionarContatoPage {
  nome: string = '';
  email: string = '';
  
  private firebaseService = inject(FirebaseService);
  private router = inject(Router);

  async salvar() {
    if (this.nome && this.email) {
      await this.firebaseService.addContato({ nome: this.nome, email: this.email });
      alert('Salvo no Firebase!');
      this.router.navigate(['/listar-contatos']);
    }
  }
}