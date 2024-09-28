import {Injectable} from '@angular/core';
import {HttpClient, HttpHeaders} from '@angular/common/http';
import {Observable, of} from 'rxjs';
import {tap} from 'rxjs/operators';
import {environment} from 'src/environments/environment';
import {AuthService} from "../../../../auth";

@Injectable({
  providedIn: 'root'
})
export class CreateCenterFacilitatorRelationService {
  private apiUrl = `${environment.apiUrl}/api/center-donors/`;

  constructor(private http: HttpClient, private auth: AuthService) {
  }

  postCenterFacilitatorRelation(
    centerId: number,
    donorId: number,
    donorType: string
  ): Observable<any> {
    // Define the request payload
    const payload = {
      "donorType": donorType,
      "center": {
        "id": centerId
      },
      "donor": {
        "id": donorId
      }
    };

    // Set the request headers
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${this.auth.getAuthFromLocalStorage()?.id_token}`,
      'Content-Type': 'application/json',
      'accept': '*/*'
    });

    // Perform the HTTP POST request
    return this.http.post<any>(this.apiUrl, payload, {headers}).pipe(
      tap(response => {
        return response;
      })
    );
  }
}
