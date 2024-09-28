import {Injectable} from '@angular/core';
import {HttpClient, HttpHeaders, HttpParams} from '@angular/common/http';
import {Observable} from 'rxjs';
import {environment} from 'src/environments/environment';
import {AuthService} from "../../../../auth";

@Injectable({
  providedIn: 'root'
})
export class CenterFacilitatorService {
  private apiUrl = `${environment.apiUrl}/api/center-donors-page`;
  private apiUrlDeleteRelation = `${environment.apiUrl}/api/center-donors/`;

  constructor(private http: HttpClient, private auth: AuthService) {
  }

  fetchCenterDonors(
    currentPage: number = 0,
    pageSize: number = 10
  ): Observable<any> {
    let params = new HttpParams()
      .set('page', (currentPage).toString())
      .append('size', pageSize.toString())


    const headers = new HttpHeaders({
      'Authorization': `Bearer ${this.auth.getAuthFromLocalStorage()?.id_token}`
    });

    return this.http.get<any>(this.apiUrl, {headers, params});
  }

  deleteRelation(relationId: string) {
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${this.auth.getAuthFromLocalStorage()?.id_token}`
    });

    return this.http.delete<any>(this.apiUrlDeleteRelation + relationId, {headers});
  }
}
