import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { tap } from 'rxjs/operators';
import { environment } from 'src/environments/environment';
import {AuthService} from "../../../../auth";

@Injectable({
  providedIn: 'root'
})
export class CenterDetailService {
  private apiUrl = `${environment.apiUrl}/api/centers/`;
  private apiDetailsUrl = `${environment.apiUrl}/api/center-detail/`;
  private apiUrlAddWatchList = `${environment.apiUrl}/api/center/add-watch-list/`;
  private apiUrlRemoveWatchList = `${environment.apiUrl}/api/center/delete-watch-list/`;
  private apiUrlArchive = `${environment.apiUrl}/api/center/archive/`;
  private apiUrlRestore = `${environment.apiUrl}/api/center/restore/`;
  private cache = new Map<string, any>(); // Cache to store user details

  constructor(private http: HttpClient, private auth: AuthService) {}

  removeCenterDetails(centerId: string) {
    if (centerId && this.cache.has(centerId)) {
      this.cache.delete(centerId);
    }
  }

  addToWatchList(centerId: string) {
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${this.auth.getAuthFromLocalStorage()?.id_token}`,
      'accept': '*/*'
    });

    // Fetch the details from the server and store them in the cache
    return this.http.post<any>(this.apiUrlAddWatchList + centerId, {}, { headers });
  }

  deleteFromWatchList(centerId: string) {
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${this.auth.getAuthFromLocalStorage()?.id_token}`,
      'accept': '*/*'
    });

    // Fetch the details from the server and store them in the cache
    return this.http.delete<any>(this.apiUrlRemoveWatchList + centerId, { headers });
  }

  archiveCenter(centerId: string) {
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${this.auth.getAuthFromLocalStorage()?.id_token}`
    });

    return this.http.delete<any>(this.apiUrlArchive + centerId, {headers});
  }

  restoreCenter(centerId: string) {
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${this.auth.getAuthFromLocalStorage()?.id_token}`
    });

    return this.http.put<any>(this.apiUrlRestore + centerId,{}, {headers});
  }

  fetchCenter(id?: string): Observable<any> {
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${this.auth.getAuthFromLocalStorage()?.id_token}`,
      'accept': '*/*'
    });

    // Fetch the details from the server and store them in the cache
    return this.http.get<any>(this.apiUrl + id, { headers });
  }
  fetchCenterDetails(id?: string): Observable<any> {
    // Check if the details are already in the cache
    if (id && this.cache.has(id)) {
      return of(this.cache.get(id));
    }

    const headers = new HttpHeaders({
      'Authorization': `Bearer ${this.auth.getAuthFromLocalStorage()?.id_token}`,
      'accept': '*/*'
    });

    // Fetch the details from the server and store them in the cache
    return this.http.get<any>(this.apiDetailsUrl + id, { headers }).pipe(
      tap(response => {
        if (id) {
          this.cache.set(id, response);
        }
      })
    );
  }
}
