import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class AudioService {

  headers = new HttpHeaders({

    'Content-Type':'application/json',

    'x-rapidapi-host':'open-ai-text-to-speech1.p.rapidapi.com',

    'x-rapidapi-key':'0899905d8msh77ab793bb20fe1fp10c68fjsn610ff181d088'

  });

  constructor(private http:HttpClient) { }

  generarAudio(texto:any, voz:any){

    let body = {

      model:"tts-1",

      input:texto,

      instructions:"Speak clearly",

      voice:voz

    };

    return this.http.post('https://open-ai-text-to-speech1.p.rapidapi.com/',body,
      {

        headers:this.headers,

        responseType:'blob'

      }

    );

  }

}