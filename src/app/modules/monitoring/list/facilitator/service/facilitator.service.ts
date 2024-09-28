import {Injectable} from '@angular/core';
import {HttpClient, HttpHeaders, HttpParams} from '@angular/common/http';
import {Observable} from 'rxjs';
import {environment} from 'src/environments/environment';
import {AuthService} from "../../../../auth";

@Injectable({
  providedIn: 'root'
})
export class FacilitatorService {
  private apiUrl = `${environment.apiUrl}/api/donors-panel`;

  constructor(private http: HttpClient, private auth: AuthService) {
  }

  fetchFacilitators(
    centerId?: string,
    identifierSpecified: string = '',
    currentPage: number = 1,
    pageSize: number = 10,
    searchQuery: string = ''
  ): Observable<any> {
    let params = new HttpParams()
      .set('page', (currentPage - 1).toString())
      .append('size', pageSize.toString())
      .append('sort', 'id,desc')
      .append('identifier.specified', identifierSpecified);


    if (centerId) {
      params = params.append('centerId.equals', centerId);
    }
    if (searchQuery) {
      params = params.append('searchField.contains', searchQuery);
    }

    const headers = new HttpHeaders({
      'Authorization': `Bearer ${this.auth.getAuthFromLocalStorage()?.id_token}`
    });

    return this.http.get<any>(this.apiUrl, {headers, params});
  }
}
