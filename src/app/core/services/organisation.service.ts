import { HttpClient } from '@angular/common/http';
import { inject, Injectable, signal } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment.development';

export interface Organisation {
  id: number;
  name: string;
  code: string;
  address: string;
  contactEmail: string;
  isActif: boolean;
  logoUrl?: string;
  emailAutorise: string;
  idContact: string;
}

@Injectable({
  providedIn: 'root',
})
export class OrganisationService {
  private readonly http = inject(HttpClient);
  private readonly url = `${environment.api}`;

  data: Observable<string> | undefined;

  constructor() {}

  getAllOrganisations() {
    return this.http.get<Organisation[]>(`${this.url}/Organisation/get-all`);
  }

  getData() : Observable<string> {
    this.data = new Observable((observer) => {
      setTimeout(() => {
        observer.next('first');
      }, 1000);
      setTimeout(() => {
        observer.next('second');
      }, 3000);
       setTimeout(() => {
         throw new Error('Je suis l erreur de l observable !!')
      }, 3000);
      setTimeout(() => {
        observer.complete();
      }, 10000);
    });
    return this.data;
  }
}
