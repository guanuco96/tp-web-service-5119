import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class GeoService {

  headers = new HttpHeaders({

    'Content-Type':'application/json',

    'x-rapidapi-host':'wft-geo-db.p.rapidapi.com',

    'x-rapidapi-key':'00899905d8msh77ab793bb20fe1fp10c68fjsn610ff181d088'

  });

  constructor(private http:HttpClient) { }

  getDivisiones(){

    return this.http.get<any>(

      'https://wft-geo-db.p.rapidapi.com/v1/geo/adminDivisions',

      { headers:this.headers }

    );

  }

}