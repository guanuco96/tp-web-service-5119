import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ConversorService } from '../../services/conversor';

@Component({
  selector: 'app-conversor',
  standalone: true,
  imports:[FormsModule],
  templateUrl: './conversor.html',
  styleUrls: ['./conversor.css']
})
export class Conversor {

  monto:any;
  desde:string = 'USD';
  hacia:string = 'ARS';

  resultado:any;

  monedas:string[] = [

    'USD',
    'ARS',
    'EUR',
    'BRL',
    'BOB',
    'CLP'

  ];

  constructor(private service:ConversorService){}

  convertir(){

    this.service.convertir(this.desde,this.hacia,this.monto).subscribe(data=>{

      this.resultado = data.result;

    });

  }

}