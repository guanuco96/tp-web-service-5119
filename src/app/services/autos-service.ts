import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class AutosService {

   headers = new HttpHeaders({

    'x-rapidapi-key': '00899905d8msh77ab793bb20fe1fp10c68fjsn610ff181d088',

    'x-rapidapi-host': 'car-specs.p.rapidapi.com'

  });

  constructor(private http:HttpClient) { }

  getMarcas(){

    return this.http.get<any[]>(

      'https://car-specs.p.rapidapi.com/v2/cars/makes',

      { headers: this.headers }

    );

  }

  getModelos(id:any){

    return this.http.get<any[]>(

      'https://car-specs.p.rapidapi.com/v2/cars/makes/' + id + '/models',

      { headers: this.headers }

    );

  }

}




