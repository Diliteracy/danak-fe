import {Component, Input, OnInit} from '@angular/core';
import * as L from 'leaflet';


@Component({
  selector: 'app-map-items',
  templateUrl: './map-items.component.html',
  styleUrl: 'map-items.component.css'
})
export class MapItemsComponent implements OnInit {
  @Input() items: any[];

  map: L.Map;
  public fullscreenOptions = {
    position: 'topleft'
  };
  constructor() {
  }

  ngOnInit(): void {
    this.initMap();
  }

  private initMap(): void {
    const customIcon = L.icon({
      iconUrl: '/assets/media/map/marker-icon.png',
      iconSize: [25, 41],
      iconAnchor: [12, 41],
      popupAnchor: [1, -34],
      shadowUrl: '/assets/media/map/marker-shadow.png',
    });
    // Initialize the map centered on Iran
    this.map = L.map('items-map', {
      center: [32.4279, 53.6880], // Latitude and Longitude of Iran's center
      zoom: 5
    });

    // Add a tile layer to add to our map, using OpenStreetMap tiles
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 18,
    }).addTo(this.map);

    // Add markers for each item
    this.items.forEach(item => {
      const marker = L.marker([item.lat, item.lng],{
        draggable: false,
        icon: customIcon
      }).addTo(this.map);
      marker.bindPopup(item.name).openPopup();
    });
  }
}
