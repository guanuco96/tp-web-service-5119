import { Component, OnInit } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { AutosService } from '../../services/autos-service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-autos',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './autos.html',
 styleUrls: ['./autos.css'],
})
export class AutosComponent {

  marcas:any[] = [];
  modelos:any[] = [];

  constructor(private service:AutosService){

    this.obtenerMarcas();

  }

  obtenerMarcas(){

    this.service.getMarcas().subscribe(data=>{


      this.marcas = data;

    });

  }

   verModelos(id:any){

    this.service.getModelos(id).subscribe(data=>{

      this.modelos = data;

    });

  }



}