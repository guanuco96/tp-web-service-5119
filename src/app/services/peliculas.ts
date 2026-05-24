import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class PeliculasService {

  url = 'https://imdb-top-100-movies.p.rapidapi.com/';

   headers = new HttpHeaders({

    'Content-Type':  'application/json',
    'x-rapidapi-host': 'imdb-top-100-movies.p.rapidapi.com',
    'x-rapidapi-key': '00899905d8msh77ab793bb20fe1fp10c68fjsn610ff181d088',
    });

     constructor(private http: HttpClient) {}

    obtenerPeliculas(){
      
      return this.http.get(this.url,{headers:this.headers});

    }
  


}
