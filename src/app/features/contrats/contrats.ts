import { Component, inject, signal } from '@angular/core';
import { TableModule } from 'primeng/table';
import { FormsModule } from '@angular/forms';
import { ButtonModule } from 'primeng/button';
import { RatingModule } from 'primeng/rating';
import { TagModule } from 'primeng/tag';
import { Contrat, ContratsService } from '../../core/services/contrats.service';


interface Column {
    field: string;
    header: string;
}

@Component({
  selector: 'app-contrats',
  imports: [ButtonModule, RatingModule, TableModule, TagModule, FormsModule],
  templateUrl: './contrats.html',
  styleUrl: './contrats.scss',
})
export class Contrats {
  private readonly csv = inject(ContratsService);

  contrats = signal<Contrat[]>([]);
  constructor() {
    this.getAllContrats();
    console.log(this.getAllContrats());
  }

  getAllContrats() {
    this.csv.getAllContrats().subscribe((data) => {
      console.log(data);
      this.contrats.set(data);
    })
  }

  getSeverity() {
    return ""
  }
}
