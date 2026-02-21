import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '../../../environments/environment.development';


export interface Contrat {
  dateDebut: string;
  dateFin: string;
  loyerMensuelHT: number;
  montantAmortissementMensuel: number | null;
  statutContrat: number;
  duree: number;
  veloId: number;
  ref: string;
  beneficiaireId: string;
  userRhId: string;
  id: number;
}


@Injectable({
  providedIn: 'root',
})

export class ContratsService {
  private readonly http = inject(HttpClient);
  private url = `${environment.api}`

  constructor() {

  }

  getAllContrats() {
    return this.http.get<Contrat[]>(`${this.url}/contrat/get-all`);
  }

}
