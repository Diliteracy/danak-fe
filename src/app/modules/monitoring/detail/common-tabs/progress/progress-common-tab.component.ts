import {Component, Input} from '@angular/core';

@Component({
  selector: 'app-progress-common-tab',
  templateUrl: './progress-common-tab.component.html',
  styleUrl: './progress-common-tab.component.scss'
})
export class ProgressCommonTabComponent {
  @Input() activities: any;
  @Input() group!: boolean;
  @Input() children: any;
}
