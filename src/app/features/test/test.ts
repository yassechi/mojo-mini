import { routes } from './../../app.routes';
import { Component, inject, input, OnDestroy, signal } from '@angular/core';
import { ButtonModule } from 'primeng/button';
import { TableModule } from 'primeng/table';
import { filter, interval, map, Observable, Subscription } from 'rxjs';
import { InputNumber } from "primeng/inputnumber";
import { FormsModule } from '@angular/forms';
import { Organisation, OrganisationService } from '../../core/services/organisation.service';

@Component({
  selector: 'app-test',
  standalone: true,
  imports: [ButtonModule, TableModule, InputNumber, FormsModule],
  templateUrl: './test.html',
  styleUrl: './test.scss',
})
export class Test implements OnDestroy {
  readonly orgS = inject(OrganisationService);

  data: Observable<string> | undefined;

  Organisations = signal<Organisation[]>([]);
  seconde = signal<string>('');
  compteurSubscription: Subscription = new Subscription();

  constructor() {
    const interv$ = interval(1000).pipe(
      filter((v) => v % 2 == 0),
      map((v) => (v % 2 == 0 ? `${v} -Pair-` : `${v} -ImPair-`)),
    );

    this.compteurSubscription = interv$.subscribe({
      next: (n) => this.seconde.set(n),
      error: (e) => console.log(e),
      // complete : console.log("complete")
    });
  }
  ngOnDestroy(): void {
    console.log('destruction !!!');
    this.compteurSubscription.unsubscribe();
  }

  GetAllOrganisation() {
    this.orgS.getAllOrganisations().subscribe((data) => {
      this.Organisations.set(data);
    });
  }

  mdata: string = '';
  getData() {
    this.orgS.getData()?.subscribe(
      (next) => {
        this.mdata = next;
        console.log(next);
      },
      (error) => {
        this.mdata = error;

        console.log(error);
      },
      () => {
        this.mdata = 'complete';
        console.log('complete');
      },
    );
  }

  num = 1;


  increment() {
    this.num += 1;
  }

  decrement() {
    this.num -= 1;
  }

  style = 'red'


}
