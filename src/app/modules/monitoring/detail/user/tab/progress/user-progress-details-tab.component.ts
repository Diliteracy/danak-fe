import {Component, OnInit} from '@angular/core';
import {ActivatedRoute} from "@angular/router";
import {UserDetailService} from "../../service/user-detail.service";

@Component({
  selector: 'app-user-progress-details-tab',
  templateUrl: './user-progress-details-tab.component.html',
})
export class UserProgressDetailsTabComponent implements OnInit {
  data: any;
  userId: string | null;

  constructor(private route: ActivatedRoute, private userDetailService: UserDetailService) {
  }

  ngOnInit() {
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
