import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '../../../environments/environment.development';

export interface User {
  id: string
  firstName: string
  lastName: string
  userName: string
  email: string
  phoneNumber?: string
  password: any
  role: number
  tailleCm: number
  isActif: boolean
  organisationId: number
  createdDate: string
  modifiedDate: string
  modifiedBy: any
  createdBy: any
}

@Injectable({
  providedIn: 'root',
})
export class EmployesService {

  private readonly http = inject(HttpClient);
  private readonly url = `${environment.api}`

  getAllEmployes() {
    return this.http.get<User[]>(`${this.url}/user/get-all`);
  }

  getOneEmploye(iid:string) {
    return this.http.get<User>(`${this.url}/user/get-one/${iid}`)
  }

}
