import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { GeoService } from '../../services/geo';

@Component({
  selector: 'app-geo',
  standalone: true,
  imports:[CommonModule],
  templateUrl: './geo.html',
  styleUrls: ['./geo.css']
})
export class GeoComponent{

  divisiones:any[] = [];

  constructor(private service:GeoService){

    this.obtener();

  }

  obtener(){

    this.service.getDivisiones().subscribe(data=>{

      console.log(data);

      this.divisiones = data.data;

    });

  }

}