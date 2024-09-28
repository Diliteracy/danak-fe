import {Injectable} from "@angular/core";
import {environment} from "../../../../../../environments/environment";
import {HttpClient, HttpHeaders, HttpParams} from "@angular/common/http";
import {Observable} from "rxjs";
import {AuthService} from "../../../../auth";

@Injectable({
  providedIn: 'root'
})
export class UserService {
  private apiUrl = `${environment.apiUrl}/api/tablet-users-panel`;
  private apiUrlArchive = `${environment.apiUrl}/api/tablet-user-archive/`;
  private apiUrlRestore = `${environment.apiUrl}/api/tablet-user-restore/`;
  private apiUrlDescription = `${environment.apiUrl}/api/tablet-user-set-description/`;
  private apiUrlSetRecoveryPhrase = `${environment.apiUrl}/api/tablet-users/set-recovery-phrase/`;

  constructor(private http: HttpClient, private auth: AuthService) {
  }

  archiveUser(userId: string) {
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${this.auth.getAuthFromLocalStorage()?.id_token}`
    });

    return this.http.delete<any>(this.apiUrlArchive + userId, {headers});
  }


  setDescription(userId: string, inputString: any) {
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${this.auth.getAuthFromLocalStorage()?.id_token}`
    });

    return this.http.post<any>(`${this.apiUrlDescription}${userId}`, inputString, { headers });
  }


  restoreUser(userId: any) {
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${this.auth.getAuthFromLocalStorage()?.id_token}`
    });

    return this.http.put<any>(this.apiUrlRestore + userId,{}, {headers});
  }

  setRecoveryPhrase(currentUserId: any, inputString: any) {
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${this.auth.getAuthFromLocalStorage()?.id_token}`
    });
    let url = this.apiUrlSetRecoveryPhrase + currentUserId
    if (inputString) url = `${url}?recoveryPhrase=${inputString}`
    return this.http.post<any>(url, {}, {headers});
  }

  fetchUsers(
    tabletId?: string,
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


    if (tabletId) {
      params = params.append('tabletId.equals', tabletId);
    }
    if (searchQuery) {
      params = params.append('searchField.contains', encodeURIComponent(searchQuery));
    }

    const headers = new HttpHeaders({
      'Authorization': `Bearer ${this.auth.getAuthFromLocalStorage()?.id_token}`
    });

    return this.http.get<any>(this.apiUrl, {headers, params});
  }
}
