import {
  AfterViewInit,
  ChangeDetectorRef,
  Component,
  ElementRef,
  Input,
  OnDestroy,
  OnInit,
  ViewChild
} from "@angular/core";
import { BehaviorSubject, of, Subscription } from "rxjs";
import * as L from "leaflet";
import { NgForm } from "@angular/forms";
import { ToastrService } from "ngx-toastr";
import { catchError, finalize, map } from "rxjs/operators";
import { CreateEditFacilitatorService } from "../service/create-edit-facilitator.service";
import { Router } from "@angular/router";

@Component({
  selector: "app-create-edit-facilitator-form",
  templateUrl: "./create-edit-facilitator-form.component.html",
  styleUrl: "./create-edit-facilitator-form.css"
})
export class CreateEditFacilitatorFormComponent implements OnInit, OnDestroy, AfterViewInit {
  isLoading$: BehaviorSubject<boolean> = new BehaviorSubject<boolean>(false);
  isLoadingSubject: BehaviorSubject<boolean>;
  isLoading: boolean;
  private unsubscribe: Subscription[] = [];
  private map: any;
  private marker: any;
  private geocoder: any;
  latitude: number;
  longitude: number;
  protected submitPressed: boolean = false;
  protected facilitatorPassword: string;
  protected facilitatorConfirmPassword: string;
  protected facilitatorOtpPhoneEnable: boolean = false;

  facilitatorId!: string;
  name: string = "";
  familyName: string = "";
  email: string = "";
  city: string = "";
  country: string = "";
  nationalCode: string = "";
  educationType: string = "";
  education: string = "";
  occupation: string = "";
  workPlace: string = "";
  workPlacePhone: string = "";
  uid: string = "";
  userId!: string;

  phoneInvalid: boolean = false;
  @Input() res!: any;

  constructor(private router: Router,private cdr: ChangeDetectorRef, private service: CreateEditFacilitatorService, private toastr: ToastrService) {
    this.isLoadingSubject = new BehaviorSubject<boolean>(true);
    const loadingSubscr = this.isLoading$
      .asObservable()
      .subscribe((res) => (this.isLoading = res));
    this.unsubscribe.push(loadingSubscr);
  }

  ngAfterViewInit() {
    this.isLoadingSubject.next(false);
    this.cdr.detectChanges();
  }

  ngOnInit(): void {
    this.initData();
    this.initMap();
    this.setupAutocomplete();
  }

  private initMap() {
    this.map = L.map("map").setView([this.getLat(), this.getLng()], 13); // Tehran, Iran

    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      maxZoom: 19
    }).addTo(this.map);

    const customIcon = L.icon({
      iconUrl: "/assets/media/map/marker-icon.png",
      iconSize: [25, 41],
      iconAnchor: [12, 41],
      popupAnchor: [1, -34],
      shadowUrl: "/assets/media/map/marker-shadow.png"
    });

    this.marker = L.marker([this.getLat(), this.getLng()], {
      draggable: true,
      icon: customIcon
    }).addTo(this.map);

    // Capture latitude and longitude on marker drag end
    this.marker.on("dragend", (event: any) => {
      const position = event.target.getLatLng();
      this.latitude = position.lat;
      this.longitude = position.lng;
    });

    // Handle double-click event to move the marker
    this.map.on("dblclick", (event: any) => {
      const newLatLng = event.latlng;
      this.marker.setLatLng(newLatLng); // Move the marker to the new position
      this.latitude = newLatLng.lat; // Update latitude and longitude
      this.longitude = newLatLng.lng;
    });

    // Initialize the geocoder (Nominatim)
    this.geocoder = (L.Control as any).Geocoder.nominatim();
  }

  private setupAutocomplete() {
    const input = document.getElementById("placeSearch") as HTMLInputElement;
    const suggestionBox = document.createElement("div");
    suggestionBox.id = "suggestions";
    suggestionBox.style.position = "absolute";
    suggestionBox.style.zIndex = "1000";
    suggestionBox.style.backgroundColor = "#fff";
    suggestionBox.style.border = "1px solid #ccc";
    suggestionBox.style.width = `${input.offsetWidth}px`;
    suggestionBox.style.maxHeight = "200px";
    suggestionBox.style.overflowY = "auto";
    suggestionBox.style.display = "none";

    document.body.appendChild(suggestionBox);

    input.addEventListener("input", () => {
      const query = input.value;
      const inputRect = input.getBoundingClientRect();
      suggestionBox.style.top = `${inputRect.bottom + window.scrollY}px`;
      suggestionBox.style.left = `${inputRect.left + window.scrollX}px`;

      if (query.length > 2) {
        this.geocoder.geocode(query, (results: any) => {
          suggestionBox.innerHTML = "";
          if (results && results.length > 0) {
            results.forEach((result: any) => {
              const suggestionItem = document.createElement("div");
              suggestionItem.style.padding = "8px";
              suggestionItem.style.cursor = "pointer";
              suggestionItem.textContent = result.name;

              suggestionItem.addEventListener("click", () => {
                this.map.setView(result.center, 13);
                this.marker.setLatLng(result.center);
                this.marker.bindPopup(result.name).openPopup();
                this.latitude = result.center.lat;
                this.longitude = result.center.lng;
                input.value = result.name;
                suggestionBox.style.display = "none";
                console.log("result.center", result.center);
                this.latitude = result.center.lat;
                this.longitude = result.center.lng;
              });

              suggestionBox.appendChild(suggestionItem);
            });
            suggestionBox.style.display = "block";
          } else {
            suggestionBox.style.display = "none";
          }
        });
      } else {
        suggestionBox.style.display = "none";
      }
    });

    document.addEventListener("click", (event) => {
      if (!input.contains(event.target as Node) && !suggestionBox.contains(event.target as Node)) {
        suggestionBox.style.display = "none";
      }
    });
  }

  private getLng() {
    if (this.longitude) return this.longitude;
    return 51.3890;
  }

  getLat() {
    if (this.latitude) return this.latitude;
    return 35.6892;
  }

  saveSettings(facilitatorForm: NgForm) {
    this.submitPressed = true;
    if (this.facilitatorId) {
      this.isLoading$.next(true);
      this.service.patchDonorDetails(
        this.facilitatorId,
        this.userId,
        this.name,
        this.familyName,
        this.email,
        this.nationalCode,
        this.educationType,
        this.education,
        this.occupation,
        this.workPlace,
        this.workPlacePhone,
        this.latitude,
        this.longitude
      ).pipe(
        map(res => {
          if (res) {
            // Show success toast
            this.toastr.success("تسهیلگر یا مدیر با موفقیت ویرایش شد!", "عملیات موفق");
          }
          return res;
        }),
        catchError((err) => {
          // Handle the error if any
          this.toastr.error("مشکلی در ذخیره سرور به وجود آمد، دوباره تلاش کنید.", "خطا!");
          return of(undefined);
        }),
        finalize(() => {
          this.isLoading$.next(false);
          this.cdr.detectChanges();
        })
      ).subscribe();
      ;
    } else if (this.validateInputs()
      && (this.facilitatorPassword === this.facilitatorConfirmPassword)
      && this.validateEmail(this.email)) {
      this.isLoading$.next(true);
      this.service.postDonorDetails(
        this.name,
        this.familyName,
        this.email,
        this.facilitatorPassword,
        this.nationalCode,
        this.educationType,
        this.education,
        this.occupation,
        this.workPlace,
        this.workPlacePhone,
        this.latitude,
        this.longitude
      ).pipe(
        map(res => {
          if (res) {
            // Show success toast
            this.toastr.success("تسهیلگر جدید با موفقیت اضافه شد!", "عملیات موفق");
            this.router.navigate(['monitoring', 'edit-facilitator'], { queryParams: { id: res.id } });
          }
          return res;
        }),
        catchError((err) => {
          // Handle the error if any
          this.toastr.error("مشکلی در ذخیره سرور به وجود آمد، دوباره تلاش کنید.", "خطا!");
          return of(undefined);
        }),
        finalize(() => {
          this.isLoading$.next(false);
          this.cdr.detectChanges();
        })
      ).subscribe();
    }
  }

  private validateInputs(): boolean {
    const requiredFields = [
      this.latitude,
      this.longitude,
      this.name,
      this.familyName,
      this.workPlacePhone,
      this.email
    ];
    // Check if any required field is missing
    return !requiredFields.some(field => !field);
  }


  ngOnDestroy() {
    this.unsubscribe.forEach((sb) => sb.unsubscribe());
  }

  validateEmail(email: string): boolean {
    // Regular expression for validating an Email
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

    // Test the email string against the regex
    return emailRegex.test(email);
  }

  private initData() {
    if (this.res) {
      this.facilitatorId = this.res.id;
      this.email = this.res.email;
      this.city = this.res.city;
      this.country = this.res.country;
      this.nationalCode = this.res.nationalCode;
      this.educationType = this.res.educationType;
      this.workPlacePhone = this.res.workPlacePhone;
      this.education = this.res.education;
      this.occupation = this.res.occupation;
      this.workPlace = this.res.workPlace;
      this.latitude = this.res.latitude;
      this.longitude = this.res.longitude;
      this.uid = this.res.uid;
      this.name = this.res.user.firstName;
      this.familyName = this.res.user.lastName;
      this.userId = this.res.user.id;
    }
  }

  onEducationChange(eTypeEvent: any) {
    this.educationType = eTypeEvent.target.value;
  }

  onNameChange(nameEvent: any) {
    this.name = nameEvent.target.value;
  }

  onLastNameChange(lastNameEvent: any) {
    this.familyName = lastNameEvent.target.value;
  }

  onPhoneChange(phoneEvent: any) {
    this.workPlacePhone = phoneEvent.target.value;
    const iranPhoneRegex = /^9\d{9}$/;
    this.phoneInvalid = !iranPhoneRegex.test(this.workPlacePhone);
  }

  onNationalCodeChange(nationalCodeEvent: any) {
    this.nationalCode = nationalCodeEvent.target.value;
  }

  onChangeOccupation(occupationEvent: any) {
    this.occupation = occupationEvent.target.value;
  }

  onWorkPlaceChange(workplaceEvent: any) {
    this.workPlace = workplaceEvent.target.value;
  }

  onEmailChange(emailEvent: any) {
    this.email = emailEvent.target.value;
  }
}
