import {Injectable} from '@angular/core';
import {HttpClient, HttpHeaders, HttpParams} from '@angular/common/http';
import {Observable, of} from 'rxjs';
import {tap} from 'rxjs/operators';
import {environment} from 'src/environments/environment';
import {AuthService} from "../../../auth";

@Injectable({
  providedIn: 'root'
})
export class DashboardService {
  private dashboardUrl = `${environment.apiUrl}/api/dashboard`;
  private tabletUrl = `${environment.apiUrl}/api/tablets-panel`;
  private userUrl = `${environment.apiUrl}/api/tablet-users-panel`;
  private cache = new Map<string, any>(); // Cache to store user details

  constructor(private http: HttpClient, private auth: AuthService) {
  }

  fetchDashboard(): Observable<any> {
    const cacheKey = 'dashboardData';

    // Check if the details are already in the cache
    if (this.cache.has(cacheKey)) {
      return of(this.cache.get(cacheKey));
    }

    const headers = new HttpHeaders({
      'Authorization': `Bearer ${this.auth.getAuthFromLocalStorage()?.id_token}`,
      'accept': '*/*'
    });

    let params = new HttpParams().set('days', '30');

    // Fetch the details from the server and store them in the cache
    return this.http.get<any>(this.dashboardUrl, { headers, params }).pipe(
      tap(response => {
        this.cache.set(cacheKey, response);
      })
    );
  }

  fetchTablets(): Observable<any> {
    let params = new HttpParams()
      .set('page', '0')
      .append('size', '5')
      .append('sort', 'id,desc')
      .append('identifier.specified', 'true');

    const headers = new HttpHeaders({
      'Authorization': `Bearer ${this.auth.getAuthFromLocalStorage()?.id_token}`
    });

    return this.http.get<any>(this.tabletUrl, {headers, params});
  }

  fetchUsers(): Observable<any> {
    let params = new HttpParams()
      .set('page', '0')
      .append('size', '5')
      .append('sort', 'id,desc')
      .append('identifier.specified', 'true');

    const headers = new HttpHeaders({
      'Authorization': `Bearer ${this.auth.getAuthFromLocalStorage()?.id_token}`
    });

    return this.http.get<any>(this.userUrl, {headers, params});
  }
}
