import { Component, inject, signal } from '@angular/core';
import { EmployesService, User } from '../../core/services/employes.service';
import { TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';
import { Tag } from 'primeng/tag';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-employes',
  imports: [TableModule, ButtonModule, Tag, RouterLink],
  templateUrl: './employes.html',
  styleUrl: './employes.scss',
})
export class Employes {
  private readonly esv = inject(EmployesService);
  employes = signal<User[]>([]);

  constructor() {
    this.getAllEmployes();
  }

  getAllEmployes() {
    this.esv.getAllEmployes().subscribe((data) => {
      this.employes.set(data);
    })
  }
}
