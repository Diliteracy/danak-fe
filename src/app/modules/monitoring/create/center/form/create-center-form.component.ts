import {Component, OnInit, OnDestroy, ChangeDetectorRef, Input} from '@angular/core';
import {BehaviorSubject, of, Subscription} from 'rxjs';
import * as L from 'leaflet';

// Importing Leaflet Control Geocoder
import 'leaflet-control-geocoder';
import {CreateCenterService} from "../service/create-center.service";
import {catchError, finalize, map} from "rxjs/operators";
import {NgForm} from "@angular/forms";
import {ToastrService} from "ngx-toastr";

@Component({
  selector: 'app-create-center-form',
  templateUrl: './create-center-form.component.html',
  styleUrls: ['./create-center-form.component.css'],
})
export class CreateCenterFormComponent implements OnInit, OnDestroy {
  isLoading$: BehaviorSubject<boolean> = new BehaviorSubject<boolean>(false);
  isLoading: boolean;
  private unsubscribe: Subscription[] = [];
  private map: any;
  private marker: any;
  private geocoder: any;
  protected submitPressed: boolean = false;
  @Input() centerName!: any;
  @Input() city!: any;
  @Input() country!: any;
  @Input() archived!: any;
  @Input() centerType!: string;
  @Input() latitude!: number;
  @Input() longitude!: number;
  @Input() centerId!: string;

  constructor(private cdr: ChangeDetectorRef, private service: CreateCenterService, private toastr: ToastrService) {
    const loadingSubscr = this.isLoading$
      .asObservable()
      .subscribe((res) => (this.isLoading = res));
    this.unsubscribe.push(loadingSubscr);
  }

  ngOnInit(): void {
    this.initMap();
    this.setupAutocomplete();
  }
  private initMap() {
    this.map = L.map('map').setView([this.getLat(), this.getLng()], 13);
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19,
    }).addTo(this.map);

    const customIcon = L.icon({
      iconUrl: '/assets/media/map/marker-icon.png',
      iconSize: [25, 41],
      iconAnchor: [12, 41],
      popupAnchor: [1, -34],
      shadowUrl: '/assets/media/map/marker-shadow.png',
    });

    this.marker = L.marker([this.getLat(), this.getLng()], {
      draggable: true,
      icon: customIcon
    }).addTo(this.map);

    // Capture latitude and longitude on marker drag end
    this.marker.on('dragend', (event: any) => {
      const position = event.target.getLatLng();
      this.latitude = position.lat;
      this.longitude = position.lng;
    });

    // Handle double-click event to move the marker
    this.map.on('dblclick', (event: any) => {
      const newLatLng = event.latlng;
      this.marker.setLatLng(newLatLng); // Move the marker to the new position
      this.latitude = newLatLng.lat; // Update latitude and longitude
      this.longitude = newLatLng.lng;
    });

    // Initialize the geocoder (Nominatim)
    this.geocoder = (L.Control as any).Geocoder.nominatim();
  }

  private getLng() {
    if (this.longitude)return this.longitude;
    return 51.3890;
  }

  getLat() {
    if (this.latitude)return this.latitude;
    return 35.6892;
  }

  private setupAutocomplete() {
    const input = document.getElementById('placeSearch') as HTMLInputElement;
    const suggestionBox = document.createElement('div');
    suggestionBox.id = 'suggestions';
    suggestionBox.style.position = 'absolute';
    suggestionBox.style.zIndex = '1000';
    suggestionBox.style.backgroundColor = '#fff';
    suggestionBox.style.border = '1px solid #ccc';
    suggestionBox.style.width = `${input.offsetWidth}px`;
    suggestionBox.style.maxHeight = '200px';
    suggestionBox.style.overflowY = 'auto';
    suggestionBox.style.display = 'none';

    document.body.appendChild(suggestionBox);

    input.addEventListener('input', () => {
      const query = input.value;
      const inputRect = input.getBoundingClientRect();
      suggestionBox.style.top = `${inputRect.bottom + window.scrollY}px`;
      suggestionBox.style.left = `${inputRect.left + window.scrollX}px`;

      if (query.length > 2) {
        this.geocoder.geocode(query, (results: any) => {
          suggestionBox.innerHTML = '';
          if (results && results.length > 0) {
            results.forEach((result: any) => {
              const suggestionItem = document.createElement('div');
              suggestionItem.style.padding = '8px';
              suggestionItem.style.cursor = 'pointer';
              suggestionItem.textContent = result.name;

              suggestionItem.addEventListener('click', () => {
                this.map.setView(result.center, 13);
                this.marker.setLatLng(result.center);
                this.marker.bindPopup(result.name).openPopup();
                this.latitude = result.center.lat;
                this.longitude = result.center.lng;
                input.value = result.name;
                suggestionBox.style.display = 'none';
                console.log('result.center', result.center);
                this.latitude = result.center.lat;
                this.longitude = result.center.lng;
              });

              suggestionBox.appendChild(suggestionItem);
            });
            suggestionBox.style.display = 'block';
          } else {
            suggestionBox.style.display = 'none';
          }
        });
      } else {
        suggestionBox.style.display = 'none';
      }
    });

    document.addEventListener('click', (event) => {
      if (!input.contains(event.target as Node) && !suggestionBox.contains(event.target as Node)) {
        suggestionBox.style.display = 'none';
      }
    });
  }

  saveSettings(form: NgForm) {
    this.submitPressed = true;
    if ((this.latitude && this.longitude && this.centerType && this.centerType !== '' && this.centerName)) {
      this.isLoading$.next(true);
      if (this.centerId) {
        this.service.patchCenterDetails(
          this.centerId,
          this.latitude,
          this.longitude,
          this.centerType,
          this.centerName
        ).pipe(
          map(res => {
            if (res) {
              // Show success toast
              this.toastr.success('مرکز ' + this.centerName + ' با موفقیت ویرایش شد شد!', 'عملیات موفق');
            }
            return res;
          }),
          catchError((err) => {
            // Handle the error if any
            this.toastr.error('مشکلی در ذخیره سرور به وجود آمد، دوباره تلاش کنید.', 'خطا!');
            return of(undefined);
          }),
          finalize(() => {
            this.isLoading$.next(false);
            this.cdr.detectChanges();
          })
        ).subscribe();
      } else {
        this.service.postCenterDetails(
          this.latitude,
          this.longitude,
          this.centerType,
          this.centerName
        ).pipe(
          map(res => {
            if (res) {
              // Show success toast
              this.toastr.success('مرکز جدید با موفقیت اضافه شد!', 'عملیات موفق');
            }
            return res;
          }),
          catchError((err) => {
            // Handle the error if any
            this.toastr.error('مشکلی در ذخیره سرور به وجود آمد، دوباره تلاش کنید.', 'خطا!');
            return of(undefined);
          }),
          finalize(() => {
            this.isLoading$.next(false);
            this.cdr.detectChanges();
          })
        ).subscribe();
      }
    }
  }

  ngOnDestroy() {
    this.unsubscribe.forEach((sb) => sb.unsubscribe());
  }
}
