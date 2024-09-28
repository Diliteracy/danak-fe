import { Component, EventEmitter, HostBinding, Input, OnInit, Output } from "@angular/core";
import { ApplyData } from "./apply.data";

@Component({
  selector: "app-activity-filter-dropdown-menu",
  templateUrl: "./activity-filter-dropdown-menu.component.html"
})
export class ActivityFilterDropdownMenuComponent implements OnInit {
  @Input() centers: any;
  @Input() tablets!: any;
  onlyArchive!: boolean;
  onlyRegister!: boolean;
  hasRecoveryPhrase!: boolean;
  hasDescription!: boolean;
  selectedCenter: any;
  selectedTablet: any;
  @Output() apply = new EventEmitter<ApplyData>();

  @HostBinding("class") class =
    "menu menu-sub menu-sub-dropdown w-250px w-md-300px";
  @HostBinding("attr.data-kt-menu") dataKtMenu = "true";
  selectedOption: string;

  constructor() {
    this.selectedOption = this.options[0].value; // Set a default value
  }

  ngOnInit(): void {
  }

  options = [
    { value: "maxActivityId,desc", viewValue: "آخرین ارتباط" },
    { value: "tabletUserId,desc", viewValue: "زمان ایجاد کاربر" },
    { value: "tabletId,desc", viewValue: "زمان ایجاد تبلت" }
  ];

  applyClicked() {
    const data: ApplyData = {
      onlyArchive: this.onlyArchive,
      onlyRegister: this.onlyRegister,
      hasRecoveryPhrase: this.hasRecoveryPhrase,
      hasDescription: this.hasDescription,
      selectedCenter: this.selectedCenter,
      selectedTablet: this.selectedTablet,
      selectedSort: this.selectedOption
    };

    this.apply.emit(data);
  }
}
