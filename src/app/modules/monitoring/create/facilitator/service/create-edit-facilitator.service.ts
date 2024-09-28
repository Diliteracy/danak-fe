import { Injectable } from "@angular/core";
import { HttpClient, HttpHeaders } from "@angular/common/http";
import { Observable } from "rxjs";
import { tap } from "rxjs/operators";
import { environment } from "src/environments/environment";
import { AuthService } from "../../../../auth";

@Injectable({
  providedIn: "root"
})
export class CreateEditFacilitatorService {
  private apiUrl = `${environment.apiUrl}/api/create-donor/`;
  private apiUrlEdit = `${environment.apiUrl}/api/donors/user/`;

  constructor(private http: HttpClient, private auth: AuthService) {
  }

  postDonorDetails(
    name: string,
    familyName: string,
    email: string,
    password: string,
    nationalCode: string,
    educationType: string,
    education: string,
    occupation: string,
    workPlace: string,
    workPlacePhone: string,
    latitude: number,
    longitude: number
  ): Observable<any> {
    const payload = {
      "name": name,
      "familyName": familyName,
      "email": email,
      "password": password,
      "nationalCode": nationalCode,
      "educationType": educationType,
      "education": education,
      "occupation": occupation,
      "workPlace": workPlace,
      "workPlacePhone": workPlacePhone,
      "latitude": latitude,
      "longitude": longitude
    };

    // Set the request headers
    const headers = new HttpHeaders({
      "Authorization": `Bearer ${this.auth.getAuthFromLocalStorage()?.id_token}`,
      "Content-Type": "application/json",
      "accept": "*/*"
    });

    // Perform the HTTP POST request
    return this.http.post<any>(this.apiUrl, payload, { headers }).pipe(
      tap(response => {
        return response;
      })
    );
  }

  removeInvalidProperties(obj: any) {
    Object.keys(obj).forEach(key => {
      if (obj[key] === undefined || obj[key] === null || obj[key] === "") {
        delete obj[key];
      } else if (typeof obj[key] === "object" && obj[key] !== null) {
        // Recursively clean nested objects
        this.removeInvalidProperties(obj[key]);
      }
    });
  }

  patchDonorDetails(id: string,
                    userId: string,
                    name: string,
                    familyName: string,
                    email: string,
                    nationalCode: string,
                    educationType: string,
                    education: string,
                    occupation: string,
                    workPlace: string,
                    workPlacePhone: string,
                    latitude: number,
                    longitude: number) {

    const payload = {
      "id": id,
      "name": name,
      "familyName": familyName,
      "email": email,
      "nationalCode": nationalCode,
      "educationType": educationType,
      "education": education,
      "occupation": occupation,
      "workPlace": workPlace,
      "workPlacePhone": workPlacePhone,
      "latitude": latitude,
      "longitude": longitude,
      "uid": "",
      "user": {
        "id": userId,
        "email": email,
        "firstName": name,
        "lastName": familyName
      }
    };

    // Set the request headers
    const headers = new HttpHeaders({
      "Authorization": `Bearer ${this.auth.getAuthFromLocalStorage()?.id_token}`,
      "Content-Type": "application/json",
      "accept": "*/*"
    });

    // Perform the HTTP POST request
    return this.http.patch<any>(this.apiUrlEdit + id, payload, { headers }).pipe(
      tap(response => {
        return response;
      })
    );
  }
}
