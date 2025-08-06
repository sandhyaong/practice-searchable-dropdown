import {
  Component,
  Input,
  OnChanges,
  OnInit,
  SimpleChange,
  SimpleChanges,
} from '@angular/core';
import { ApiService } from 'src/app/service/api.service';

@Component({
  selector: 'app-table',
  templateUrl: './table.component.html',
  styleUrls: ['./table.component.scss'],
})
export class TableComponent implements OnInit, OnChanges {
  customers!: any[];

  statuses: any[] = [];

  activityValues: number[] = [0, 100];
  @Input() mockJson!: any[];

  constructor(private apiService: ApiService) {}

  ngOnInit() {}
  ngOnChanges(simple: SimpleChanges) {
    this.customers = this.mockJson;

    this.customers.forEach(
      (customer) => (customer.date = new Date(customer.date))
    );
  }

  clear(table: any) {
    table.clear();
  }
}
