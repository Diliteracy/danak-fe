import {Component, OnInit} from '@angular/core';
import {ActivatedRoute, RouterLink} from "@angular/router";
import {TabletDetailService} from "../../service/tablet-detail.service";

@Component({
  selector: 'app-center',
  templateUrl: './tablet-center-detail-tab.component.html',
  styleUrl: './tablet-center-detail-tab.component.scss'
})
export class TabletCenterDetailTabComponent implements OnInit{
  data: any;
  tabletId: string | null;

  constructor(private route: ActivatedRoute, private tabletDetailService:TabletDetailService) {
  }

  ngOnInit(): void {
    this.route.queryParams.subscribe(params => {
      this.tabletId = params['id'];
      if (this.tabletId) {
        this.tabletDetailService.fetchTabletDetails(this.tabletId).subscribe(data => {
          this.data = data;
        });
      }
    });
  }

  getCenterAsArray(center: any) {
    if (!center) return undefined;
    return [center];
  }
}
