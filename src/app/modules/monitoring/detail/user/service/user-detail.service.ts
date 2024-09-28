import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { tap } from 'rxjs/operators';
import { environment } from 'src/environments/environment';
import {AuthService} from "../../../../auth";

@Injectable({
  providedIn: 'root'
})
export class UserDetailService {
  private apiUrl = `${environment.apiUrl}/api/tablet-user-detail/`;
  private apiUrlAddWatchList = `${environment.apiUrl}/api/tablet-user/add-watch-list/`;
  private apiUrlRemoveWatchList = `${environment.apiUrl}/api/tablet-user/delete-watch-list/`;
  private cache = new Map<string, any>(); // Cache to store user details

  constructor(private http: HttpClient, private auth: AuthService) {}

  removeUserDetails(id: string){
    if (id && this.cache.has(id)) {
      this.cache.delete(id);
    }
  }

  fetchUserDetails(id?: string): Observable<any> {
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

  addToWatchList(userId: string) {

    const headers = new HttpHeaders({
      'Authorization': `Bearer ${this.auth.getAuthFromLocalStorage()?.id_token}`,
      'accept': '*/*'
    });

    // Fetch the details from the server and store them in the cache
    return this.http.post<any>(this.apiUrlAddWatchList + userId, {}, { headers });
  }

  deleteFromWatchList(userId: string) {

    const headers = new HttpHeaders({
      'Authorization': `Bearer ${this.auth.getAuthFromLocalStorage()?.id_token}`,
      'accept': '*/*'
    });

    // Fetch the details from the server and store them in the cache
    return this.http.delete<any>(this.apiUrlRemoveWatchList + userId, { headers });
  }
}
