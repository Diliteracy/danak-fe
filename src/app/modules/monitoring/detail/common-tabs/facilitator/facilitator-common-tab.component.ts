import {Component, Input} from '@angular/core';

@Component({
  selector: 'app-facilitator-common-tab',
  templateUrl: './facilitator-common-tab.component.html',
  styleUrl: './facilitator-common-tab.component.scss'
})
export class FacilitatorCommonTabComponent {
  @Input() facilitators: any;
  @Input() center: any;
}
