import { Routes } from '@angular/router';
import { Peliculas } from './components/peliculas/peliculas';
import { AutosComponent } from './components/autos/autos';
import { Conversor } from './components/conversor/conversor';
import { AudioComponent } from './components/audio/audio';
import { GeoComponent } from './components/geo/geo';
import { Ciudad } from './components/ciudad/ciudad';

export const routes: Routes = [


     {
    path:'',
    redirectTo:'peliculas',
    pathMatch:'full'
  },

  {
    path:'peliculas',
    component:Peliculas
  },
  {
  path:'autos',
  component: AutosComponent
},
{
  path:'conversor',
  component: Conversor
},
{
  path:'audio',
  component: AudioComponent
},
{
  path:'geo',
  component: GeoComponent
},
 {
    path:'ciudad',
    component: Ciudad
  },

];
