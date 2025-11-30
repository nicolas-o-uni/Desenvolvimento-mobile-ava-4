import { Injectable } from '@angular/core';
import { initializeApp } from 'firebase/app';
import { getFirestore, collection, addDoc, getDocs, Firestore } from 'firebase/firestore';
import { Observable, from, map } from 'rxjs';

const firebaseConfig = {
  apiKey: "AIzaSyB7mPReKkHNkosmYre8ETG62EtqiTDOxck",
  authDomain: "projeto-contatos-ccdcf.firebaseapp.com",
  projectId: "projeto-contatos-ccdcf",
  storageBucket: "projeto-contatos-ccdcf.firebasestorage.app",
  messagingSenderId: "145300962332",
  appId: "1:145300962332:web:3d0d920bd046e1877173d9"
};

@Injectable({
  providedIn: 'root'
})
export class FirebaseService {
  private app = initializeApp(firebaseConfig);
  private firestore: Firestore = getFirestore(this.app);
  private collectionName = 'contatos';

  constructor() { }

  // Listar contatos
  getContatos(): Observable<any[]> {
    const contactsRef = collection(this.firestore, this.collectionName);
    return from(getDocs(contactsRef)).pipe(
    map(snapshot => {
      const contacts: any[] = [];
      snapshot.forEach(doc => {
        contacts.push({ 
          id: doc.id, 
          ...doc.data() 
        });
      });
      return contacts;
    })
  );
  }

  // Adicionar contato
  addContato(contato: { nome: string, email: string }) {
    const contactsRef = collection(this.firestore, this.collectionName);
    return addDoc(contactsRef, contato);
  }
}