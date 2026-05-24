import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class CiudadService {

  private apiUrl =
  'https://wft-geo-db.p.rapidapi.com/v1/geo/cities';

  constructor(private http: HttpClient) { }

  buscarCiudad(nombre:string){

    const headers = new HttpHeaders({

      'X-RapidAPI-Key':'00899905d8msh77ab793bb20fe1fp10c68fjsn610ff181d088',

      'X-RapidAPI-Host':'wft-geo-db.p.rapidapi.com'

    });

    return this.http.get(
      `${this.apiUrl}?namePrefix=${nombre}`,
      { headers }
    );

  }

}