import {Injectable} from '@angular/core';
import {HttpClient, HttpHeaders} from '@angular/common/http';
import {Observable, of} from 'rxjs';
import {tap} from 'rxjs/operators';
import {environment} from 'src/environments/environment';
import {AuthService} from "../../../../auth";

@Injectable({
  providedIn: 'root'
})
export class CreateCenterService {
  private apiUrl = `${environment.apiUrl}/api/create-center/`;
  private apiEditUrl = `${environment.apiUrl}/api/edit-center/`;

  constructor(private http: HttpClient, private auth: AuthService) {
  }

  patchCenterDetails(
    centerId: string,
    latitude: number,
    longitude: number,
    centerType: string,
    centerName: string
  ): Observable<any> {
    // Define the request payload
    const payload = {
      id: centerId,
      name: centerName,
      centerType: centerType,
      latitude: latitude,
      longitude: longitude
    };

    // Set the request headers
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${this.auth.getAuthFromLocalStorage()?.id_token}`,
      'Content-Type': 'application/json',
      'accept': '*/*'
    });

    // Perform the HTTP POST request
    return this.http.patch<any>(this.apiEditUrl + centerId, payload, {headers}).pipe(
      tap(response => {
        return response;
      })
    );
  }
  postCenterDetails(
    latitude: number,
    longitude: number,
    centerType: string,
    centerName: string
  ): Observable<any> {
    // Define the request payload
    const payload = {
      name: centerName,
      centerType: centerType,
      latitude: latitude,
      longitude: longitude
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
