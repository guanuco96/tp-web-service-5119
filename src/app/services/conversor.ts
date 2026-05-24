import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ConversorService {

  headers = new HttpHeaders({

    'apikey':'OA47KmRWezwOSPsGKXZ5q2XF7a1yrXVD'

  });

  constructor(private http:HttpClient) { }

  convertir(desde:any, hacia:any, monto:any){

    return this.http.get<any>(

      'https://api.apilayer.com/currency_data/convert?to='+ hacia +'&from='+ desde +'&amount='+ monto,{ headers:this.headers }

    );
  }

}