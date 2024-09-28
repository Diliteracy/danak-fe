import {Component, Input, OnInit} from '@angular/core';
import {IconUserModel} from './icon-user.model';

@Component({
  selector: 'app-center-card',
  templateUrl: './center.card.component.html',
})
export class CenterCardComponent implements OnInit {
  @Input() icon: string = '';
  @Input() title: string = '';
  @Input() description: string = '';
  @Input() date: string = '';
  @Input() budget: string = '';
  @Input() progress: number = 50;
  @Input() donors: any[] = [];
  @Input() id: string = '';
  mappedUsers: IconUserModel[] = [];

  constructor() {
  }

  ngOnInit(): void {
    if (this.donors) {
      this.mappedUsers = this.donors.map(donor => this.mapToIconUserModel(donor));
    }
  }

  mapToIconUserModel(donor: any): IconUserModel {
    return {
      name: donor.name.concat(' ').concat(donor.familyName),
      avatar: undefined,
      initials: this.getInitials(donor.name)
    };
  }


  getInitials(name: string): string {
    return name.split(' ').map(n => n[0]).join('');
  }
}
