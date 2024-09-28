import {Injectable} from '@angular/core';
import {HttpClient, HttpHeaders, HttpParams} from '@angular/common/http';
import {Observable, of} from 'rxjs';
import {environment} from 'src/environments/environment';
import {AuthService} from "../../../../auth";
import {catchError, finalize, map, switchMap, tap} from "rxjs/operators";

@Injectable({
  providedIn: 'root'
})
export class TabletService {
  private apiUrl = `${environment.apiUrl}/api/tablets-panel`;
  private apiUrlTablets = `${environment.apiUrl}/api/tablets/`;

  constructor(private http: HttpClient, private auth: AuthService) {
  }

  assignIdentifier(tabletId: any, identifier: string | null) {
    // Set the request headers
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${this.auth.getAuthFromLocalStorage()?.id_token}`,
      'Content-Type': 'application/json',
      'accept': '*/*'
    });
    if (identifier == null) {
      // Fetch the tablet first, modify the center, and then send the PATCH request
      return this.fetchSingleTablet(tabletId).pipe(
        map(tablet => {
          // Set the center to null
          tablet.identifier = null;

          // Return the modified tablet object to be used as the payload
          return tablet;
        }),
        switchMap(modifiedTablet => {
          // Perform the PATCH request with the modified tablet object
          return this.http.put<any>(this.apiUrlTablets + tabletId, modifiedTablet, {headers});
        }),
        tap(response => {
          // Handle the successful response here if needed
          return response;
        }),
        catchError((err) => {
          // Handle errors here
          console.error('Error during PATCH request:', err);
          return of(null); // or throwError(err) depending on your error handling strategy
        }),
        finalize(() => {
          // Perform any cleanup or final actions
        })
      );
    } else {
      // If centerId is not null, proceed with the original payload
      const payload = {
        "id": tabletId,
        "identifier": identifier,
      };

      return this.http.patch<any>(this.apiUrlTablets + tabletId, payload, {headers}).pipe(
        tap(response => {
          return response;
        }),
        catchError((err) => {
          // Handle errors here
          console.error('Error during PATCH request:', err);
          return of(null); // or throwError(err) depending on your error handling strategy
        }),
        finalize(() => {
          // Perform any cleanup or final actions
        })
      );
    }
  }

  assignTabletToCenter(tabletId: any, centerId: string | null) {
    // Set the request headers
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${this.auth.getAuthFromLocalStorage()?.id_token}`,
      'Content-Type': 'application/json',
      'accept': '*/*'
    });

    if (centerId == null) {
      // Fetch the tablet first, modify the center, and then send the PATCH request
      return this.fetchSingleTablet(tabletId).pipe(
        map(tablet => {
          // Set the center to null
          tablet.center = null;

          // Return the modified tablet object to be used as the payload
          return tablet;
        }),
        switchMap(modifiedTablet => {
          // Perform the PATCH request with the modified tablet object
          return this.http.put<any>(this.apiUrlTablets + tabletId, modifiedTablet, {headers});
        }),
        tap(response => {
          // Handle the successful response here if needed
          return response;
        }),
        catchError((err) => {
          // Handle errors here
          console.error('Error during PATCH request:', err);
          return of(null); // or throwError(err) depending on your error handling strategy
        }),
        finalize(() => {
          // Perform any cleanup or final actions
        })
      );
    } else {
      // If centerId is not null, proceed with the original payload
      let payload = {
        "id": tabletId,
        "center": {
          "id": centerId
        },
      };

      return this.http.patch<any>(this.apiUrlTablets + tabletId, payload, {headers}).pipe(
        tap(response => {
          return response;
        }),
        catchError((err) => {
          // Handle errors here
          console.error('Error during PATCH request:', err);
          return of(null); // or throwError(err) depending on your error handling strategy
        }),
        finalize(() => {
          // Perform any cleanup or final actions
        })
      );
    }
  }


  fetchTablets(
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
      params = params.append('searchField.contains', encodeURIComponent(searchQuery));
    }

    const headers = new HttpHeaders({
      'Authorization': `Bearer ${this.auth.getAuthFromLocalStorage()?.id_token}`
    });

    return this.http.get<any>(this.apiUrl, {headers, params});
  }

  fetchSingleTablet(id?: number | null): Observable<any> {
    // Check if the details are already in the cache

    const headers = new HttpHeaders({
      'Authorization': `Bearer ${this.auth.getAuthFromLocalStorage()?.id_token}`,
      'accept': '*/*'
    });

    // Fetch the details from the server and store them in the cache
    return this.http.get<any>(this.apiUrlTablets + id, {headers});
  }
}
