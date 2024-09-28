import {Component, OnInit} from '@angular/core';
import {ActivatedRoute} from "@angular/router";
import {TabletDetailService} from "../../service/tablet-detail.service";

@Component({
  selector: 'app-facilitator',
  templateUrl: './tablet-facilitator-detail-tab.component.html',
  styleUrl: './tablet-facilitator-detail-tab.component.scss'
})
export class TabletFacilitatorDetailTabComponent implements OnInit{
  data: any;
  tabletId: string | null;

  constructor(private route: ActivatedRoute, private tabletDetailService: TabletDetailService) {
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

}
