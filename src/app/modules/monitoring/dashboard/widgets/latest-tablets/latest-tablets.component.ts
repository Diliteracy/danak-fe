import {Component, Input} from '@angular/core';

@Component({
  selector: 'app-latest-tablets',
  templateUrl: './latest-tablets.component.html',
})
export class LatestTabletsComponent {
  @Input() tablets: any

  constructor() {
  }

  getTabletDescription(tablet: any) {
    return "تبلت " +
      `${tablet.identifier}
          با
          ${tablet.numberOfUsers}
          کاربر ایجاد شد.`;
  }
}
