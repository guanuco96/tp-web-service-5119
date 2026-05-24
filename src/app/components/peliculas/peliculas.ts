import { Component } from '@angular/core';
import { PeliculasService } from '../../services/peliculas';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-peliculas',
  standalone:true,
  imports: [CommonModule],
  templateUrl: './peliculas.html',
  styleUrl: './peliculas.css',
})
export class Peliculas {

  peliculas:any[] = [];

   constructor( private peliculasService: PeliculasService){

   }

   ngOnInit(){

    this.peliculasService.obtenerPeliculas().subscribe((data:any)=>{

      this.peliculas = data;
    });

  }


}
