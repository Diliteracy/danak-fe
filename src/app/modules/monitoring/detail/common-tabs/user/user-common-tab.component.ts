import {Component, Input} from '@angular/core';
@Component({
  selector: 'app-user-common-tab',
  templateUrl: './user-common-tab.component.html',
  styleUrl: './user-common-tab.component.scss'
})
export class UserCommonTabComponent {
  @Input() childrens:any;
}
