import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { tap } from 'rxjs/operators';
import { environment } from 'src/environments/environment';
import {AuthService} from "../../../../auth";

@Injectable({
  providedIn: 'root'
})
export class TabletDetailService {
  private apiUrl = `${environment.apiUrl}/api/tablet-detail/`;
  private cache = new Map<string, any>(); // Cache to store user details
  private apiUrlAddWatchList = `${environment.apiUrl}/api/tablet/add-watch-list/`;
  private apiUrlRemoveWatchList = `${environment.apiUrl}/api/tablet/delete-watch-list/`;
  private apiUrlArchive = `${environment.apiUrl}/api/tablet/archive/`;
  private apiUrlRestore = `${environment.apiUrl}/api/tablet/restore/`;
  constructor(private http: HttpClient, private auth: AuthService) {}

  fetchTabletDetails(id?: string): Observable<any> {
    // Check if the details are already in the cache
    if (id && this.cache.has(id)) {
      return of(this.cache.get(id));
    }

    const headers = new HttpHeaders({
      'Authorization': `Bearer ${this.auth.getAuthFromLocalStorage()?.id_token}`,
      'accept': '*/*'
    });

    // Fetch the details from the server and store them in the cache
    return this.http.get<any>(this.apiUrl + id, { headers }).pipe(
      tap(response => {
        if (id) {
          this.cache.set(id, response);
        }
      })
    );
  }

  removeTabletDetails(tabletId: string) {
    if (tabletId && this.cache.has(tabletId)) {
      this.cache.delete(tabletId);
    }
  }

  addToWatchList(tabletId: string) {
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${this.auth.getAuthFromLocalStorage()?.id_token}`,
      'accept': '*/*'
    });

    // Fetch the details from the server and store them in the cache
    return this.http.post<any>(this.apiUrlAddWatchList + tabletId, {}, { headers });
  }

  deleteFromWatchList(tabletId: string) {
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${this.auth.getAuthFromLocalStorage()?.id_token}`,
      'accept': '*/*'
    });

    // Fetch the details from the server and store them in the cache
    return this.http.delete<any>(this.apiUrlRemoveWatchList + tabletId, { headers });
  }

  archiveTablet(tabletId: string) {
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${this.auth.getAuthFromLocalStorage()?.id_token}`
    });

    return this.http.delete<any>(this.apiUrlArchive + tabletId, {headers});
  }

  restoreTablet(tabletId: string) {
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${this.auth.getAuthFromLocalStorage()?.id_token}`
    });

    return this.http.put<any>(this.apiUrlRestore + tabletId,{}, {headers});
  }
}
