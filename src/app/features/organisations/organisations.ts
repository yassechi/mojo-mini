import { Component } from '@angular/core';
import { inject, OnDestroy, signal } from '@angular/core';
import { ButtonModule } from 'primeng/button';
import { TableModule } from 'primeng/table';
import { filter, interval, map, Observable, Subscription } from 'rxjs';
import { TagModule } from 'primeng/tag';
import { Organisation, OrganisationService } from '../../core/services/organisation.service';

@Component({
  selector: 'app-organisations',
  imports: [ButtonModule, TableModule, TagModule],
  templateUrl: './organisations.html',
  styleUrl: './organisations.scss',
})
export class Organisations {
  readonly orgS = inject(OrganisationService);
  Organisations = signal<Organisation[]>([]);

  constructor() {
    this.GetAllOrganisation();
  }

    GetAllOrganisation() {
    this.orgS.getAllOrganisations().subscribe((data) => {
      this.Organisations.set(data);
    });
  }
}
