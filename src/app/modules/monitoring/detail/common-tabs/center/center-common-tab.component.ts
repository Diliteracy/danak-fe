import {Component, Input, input} from '@angular/core';

@Component({
  selector: 'app-center-common-tab',
  templateUrl: './center-common-tab.component.html',
  styleUrl: './center-common-tab.component.scss'
})
export class CenterCommonTabComponent {
  @Input() centers: any;
}
