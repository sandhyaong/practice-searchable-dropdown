import { Component, Input, OnInit, EventEmitter, Output } from '@angular/core';
import { MatCheckboxChange } from '@angular/material/checkbox';

@Component({
  selector: 'app-side-filter',
  templateUrl: './side-filter.component.html',
  styleUrls: ['./side-filter.component.scss'],
})
export class SideFilterComponent implements OnInit {
  filteredData: any = {};
  availableKeys = [
    {
      key: 'first_name',
      value: 'first name',
    },
    {
      key: 'last_name',
      value: 'last name',
    },
    {
      key: 'email',
      value: 'email',
    },
    {
      key: 'gender',
      value: 'gender',
    },
    {
      key: 'ip_address',
      value: 'ip address',
    },
    {
      key: 'confidential_status',
      value: 'confidential status',
    },
    {
      key: 'file_type',
      value: 'file type',
    },
    {
      key: 'email_to',
      value: 'email to',
    },
    {
      key: 'email_from',
      value: 'email from',
    },
    {
      key: 'date_sent',
      value: 'date sent',
    },
    {
      key: 'body',
      value: 'body',
    },
  ];
  @Input() mockJson: any[] = [];
  @Output() outData = new EventEmitter<any[]>();

  constructor() {}

  ngOnInit(): void {}

  getFieldDetails(field: string) {
    return Array.from(new Set(this.mockJson.map((d) => d[field])));
  }

  onCheck(event: any, f: string, p: string) {
    console.log(event.source.value, f, p);
    if (this.filteredData[p] && this.filteredData[p]?.length)
      this.filteredData[p].push(f);
    else this.filteredData[p] = [f];

    let filtered: any = this.mockJson;
    Object.entries(this.filteredData).map(([key, value]) => {
      if ((value as any).length) {
        (value as any[]).map((val) => {
          filtered = filtered.filter((r: any) => r[key] === val);
        });
      }
    });

    this.outData.emit(filtered);
  }
}
