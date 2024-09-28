import {Component, Input, OnInit} from '@angular/core';

@Component({
  selector: 'app-latest-users',
  templateUrl: './latest-users.component.html',
})
export class LatestUsersComponent implements OnInit {
  @Input() users: any;
  @Input() totalUsers: any;

  constructor() {
  }

  ngOnInit(): void {
  }
}
