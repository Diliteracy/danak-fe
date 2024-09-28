import {Injectable} from "@angular/core";
import {environment} from "../../../../../../environments/environment";
import {HttpClient, HttpHeaders, HttpParams} from "@angular/common/http";
import {Observable} from "rxjs";
import {AuthService} from "../../../../auth";

@Injectable({
  providedIn: 'root'
})
export class CenterService {
  private apiUrl = `${environment.apiUrl}/api/centers-panel`;

  constructor(private http: HttpClient, private auth: AuthService) {
  }

  fetchCenterList(
    currentPage: number = 1,
    pageSize: number = 10,
    searchQuery: string = ''
  ): Observable<any> {
    let params = new HttpParams()
      .set('page', (currentPage - 1).toString())
      .append('size', pageSize.toString())
      .append('sort', 'id,desc')

    if (searchQuery) {
      params = params.append('searchField.contains', searchQuery);
    }

    const headers = new HttpHeaders({
      'Authorization': `Bearer ${this.auth.getAuthFromLocalStorage()?.id_token}`
    });

    return this.http.get<any>(this.apiUrl, {headers, params});
  }

}
