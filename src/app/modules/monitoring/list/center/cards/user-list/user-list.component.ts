import { Component, Input, OnInit } from '@angular/core';
import { IconUserModel } from '../card/icon-user.model';

@Component({
  selector: 'app-center-user-list',
  templateUrl: './user-list.component.html',
  styleUrls: ['./user-list.component.scss'],
})
export class UserListComponent implements OnInit {
  @Input() users: Array<IconUserModel> = [];

  constructor() {}

  ngOnInit(): void {}
}
