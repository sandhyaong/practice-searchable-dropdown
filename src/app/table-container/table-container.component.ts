import { Component, OnInit } from '@angular/core';
import { ApiService } from '../service/api.service';

@Component({
  selector: 'app-table-container',
  templateUrl: './table-container.component.html',
  styleUrls: ['./table-container.component.scss'],
})
export class TableContainerComponent {
  mockJson = require(`src/assets/data/mock-data.json`);

  filterData = require(`src/assets/data/mock-data.json`);
  getFilteredData(data: any[]) {
    this.filterData = data;
  }
}
