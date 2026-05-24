import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AudioService } from '../../services/audio';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-audio',
  standalone: true,
  imports:[FormsModule, CommonModule],
  templateUrl: './audio.html',
  styleUrls: ['./audio.css'],
})
export class AudioComponent {

  texto:string = '';

  voz:string = 'alloy';

  audioUrl:any;

  voces:string[] = [

    'alloy',
    'echo',
    'fable',
    'nova',
    'onyx',
    'shimmer'

  ];

  constructor(private service:AudioService){}

  generar(){

    this.service.generarAudio(

      this.texto,

      this.voz

    ).subscribe(data=>{

      console.log(data);
      this.audioUrl = URL.createObjectURL(data);

    });

  }

}