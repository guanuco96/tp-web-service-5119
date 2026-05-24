import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CiudadService } from '../../services/ciudad';

@Component({
  selector: 'app-ciudad',
  imports: [FormsModule],
  templateUrl: './ciudad.html',
  styleUrl: './ciudad.css'
})
export class Ciudad {

  ciudad:string = '';

  ciudades:any[] = [];

  constructor(private ciudadService: CiudadService){}

  buscar(){

    this.ciudadService.buscarCiudad(this.ciudad)
    .subscribe((data:any)=>{

      console.log(data);

      this.ciudades = data.data;

    });

  }

}