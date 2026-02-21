import { Component, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-edit-employe',
  imports: [],
  templateUrl: './edit-employe.html',
  styleUrl: './edit-employe.scss',
})
export class EditEmploye {

  private readonly route = inject(ActivatedRoute);

  constructor() {
    this.route.params.subscribe(data => {
      console.log((data as any).id );
    })
  }
}
 