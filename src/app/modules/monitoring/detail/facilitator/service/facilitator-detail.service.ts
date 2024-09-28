import {Injectable} from "@angular/core";
import {environment} from "../../../../../../environments/environment";
import {HttpClient, HttpHeaders} from "@angular/common/http";
import {AuthService} from "../../../../auth";
import {Observable, of} from "rxjs";
import {tap} from "rxjs/operators";

@Injectable({
  providedIn: 'root'
})
export class FacilitatorDetailService {
  private apiUrl = `${environment.apiUrl}/api/donor-detail/`;
  private apiDonorUserUrl = `${environment.apiUrl}/api/donors/user/`;
  private cache = new Map<string, any>(); // Cache to store user details
  private apiUrlAddWatchList = `${environment.apiUrl}/api/donor/add-watch-list/`;
  private apiUrlRemoveWatchList = `${environment.apiUrl}/api/donor/delete-watch-list/`;
  private apiUrlArchive = `${environment.apiUrl}/api/donor/archive/`;
  private apiUrlRestore = `${environment.apiUrl}/api/donor/restore/`;

  constructor(private http: HttpClient, private auth: AuthService) {}

  fetchFacilitatorUser(id?: string): Observable<any> {
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${this.auth.getAuthFromLocalStorage()?.id_token}`,
      'accept': '*/*'
    });
    // Fetch the details from the server and store them in the cache
    return this.http.get<any>(this.apiDonorUserUrl + id, { headers });
  }
  fetchFacilitatorDetails(id?: string): Observable<any> {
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

  removeFacilitatorDetails(facilitatorId: string) {
    if (facilitatorId && this.cache.has(facilitatorId)) {
      this.cache.delete(facilitatorId);
    }
  }

  addToWatchList(facilitatorId: string) {
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${this.auth.getAuthFromLocalStorage()?.id_token}`,
      'accept': '*/*'
    });

    // Fetch the details from the server and store them in the cache
    return this.http.post<any>(this.apiUrlAddWatchList + facilitatorId, {}, { headers });
  }

  deleteFromWatchList(facilitatorId: string) {
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${this.auth.getAuthFromLocalStorage()?.id_token}`,
      'accept': '*/*'
    });

    // Fetch the details from the server and store them in the cache
    return this.http.delete<any>(this.apiUrlRemoveWatchList + facilitatorId, { headers });
  }

  archiveFacilitator(facilitatorId: string) {
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${this.auth.getAuthFromLocalStorage()?.id_token}`
    });

    return this.http.delete<any>(this.apiUrlArchive + facilitatorId, {headers});
  }

  restoreFacilitator(facilitatorId: string) {
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${this.auth.getAuthFromLocalStorage()?.id_token}`
    });

    return this.http.put<any>(this.apiUrlRestore + facilitatorId,{}, {headers});
  }
}
