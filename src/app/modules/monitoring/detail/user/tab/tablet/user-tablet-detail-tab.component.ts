import {Component, OnInit} from '@angular/core';
import {ActivatedRoute} from "@angular/router";
import {UserDetailService} from "../../service/user-detail.service";

@Component({
  selector: 'app-tablet',
  templateUrl: './user-tablet-detail-tab.component.html',
  styleUrl: './user-tablet-detail-tab.component.scss'
})
export class UserTabletDetailTabComponent implements OnInit {
  data: any;
  userId: string | null;

  constructor(private route: ActivatedRoute, private userDetailService: UserDetailService) {
  }

  ngOnInit(): void {
    this.route.queryParams.subscribe(params => {
      this.userId = params['id'];
      if (this.userId) {
        this.userDetailService.fetchUserDetails(this.userId).subscribe(data => {
          this.data = data;
        });
      }
    });
  }

}
