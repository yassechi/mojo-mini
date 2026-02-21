import { ActivatedRoute } from '@angular/router';
import { Component, inject, signal } from '@angular/core';
import { EmployesService, User } from '../../../core/services/employes.service';

@Component({
  selector: 'app-info-employe',
  imports: [],
  templateUrl: './info-employe.html',
  styleUrl: './info-employe.scss',
})
export class InfoEmploye {
  private readonly esv = inject(EmployesService);
  private readonly route = inject(ActivatedRoute);
  employe = signal<User | null>(null);

  id = '';

  constructor() {
    this.route.params.subscribe((data) => {
      this.id = (data as any).id;
    });
    this.getUser(this.id);
  }

  getUser(iid: string) {
    this.esv.getOneEmploye(iid).subscribe((data) => {
      this.employe.set(data);
    });
  }
}
