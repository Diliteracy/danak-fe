import {Component, Input, OnInit} from '@angular/core';
import {Router} from '@angular/router';

@Component({
  selector: 'app-tablet-common-tab',
  templateUrl: './tablet-common-tab.component.html',
  styleUrl: './tablet-common-tab.component.scss'
})
export class TabletCommonTabComponent implements OnInit {
  @Input() tablets: any;

  constructor(private router: Router) {
  }

  ngOnInit(): void {
  }

  navigateToTabletPage(tabletId: string) {
    this.router.navigate(['/monitoring/tablet/details/overview'], {queryParams: {id: tabletId}});
  }
}
