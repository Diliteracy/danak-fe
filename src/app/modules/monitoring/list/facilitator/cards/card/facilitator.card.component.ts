import { Component, HostBinding, Input } from '@angular/core';

@Component({
  selector: 'app-facilitator-card',
  templateUrl: './facilitator.card.component.html',
})
export class FacilitatorCardComponent {
  @Input() color: string = '';
  @Input() avatar: string = '';
  @Input() online: boolean = false;
  @Input() name: string = '';
  @Input() job: string = '';
  @Input() id: string = '';
  @Input() address: string = '';
  @Input() province: string = '';
  @Input() totalCenters: string = '';
  @HostBinding('class') class = 'card';

  constructor() {}
}
