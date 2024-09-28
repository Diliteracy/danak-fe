import { Injectable } from "@angular/core";
import { HttpClient, HttpHeaders, HttpParams } from "@angular/common/http";
import { Observable } from "rxjs";
import { environment } from "src/environments/environment";
import { AuthService } from "../../../../auth";

@Injectable({
  providedIn: "root"
})
export class ProgressService {
  private apiUrl = `${environment.apiUrl}/api/activities-page`;

  constructor(private http: HttpClient, private auth: AuthService) {
  }

  fetchProgress(
    currentPage: number = 0,
    pageSize: number = 10,
    searchQuery: string = "",
    days: number = 30,
    onlyArchive: boolean,
    onlyRegister: boolean,
    hasRecoveryPhrase: boolean,
    hasDescription: boolean,
    selectedCenter: any,
    selectedTablet: any,
    sort: any
  ): Observable<any> {
    let params = new HttpParams()
      .set("page", (currentPage).toString())
      .append("size", pageSize.toString())
      .append("days", days);

    if (searchQuery) {
      params = params.append("activitySearchField.contains", (searchQuery));
    }
    if (onlyArchive) {
      params = params.append("archived.equals", onlyArchive);
    }else{
      params = params.append("archived.equals", false);
    }
    if (onlyRegister) {
      params = params.append("registered", onlyRegister);
    }
    if (hasRecoveryPhrase) {
      params = params.append("recoveryPhrase.specified", hasRecoveryPhrase);
    }
    if (hasDescription) {
      params = params.append("description", hasDescription);
    }
    if (selectedCenter) {
      params = params.append("centerId.equals", selectedCenter);
    }
    if (selectedTablet) {
      params = params.append("tabletId.equals", selectedTablet);
    }
    if (sort) {
      params = params.append("sort", sort);
    } else {
      params = params.append("sort", "maxActivityId,desc");
    }
    const headers = new HttpHeaders({
      "Authorization": `Bearer ${this.auth.getAuthFromLocalStorage()?.id_token}`
    });

    return this.http.get<any>(this.apiUrl, { headers, params });
  }
}
