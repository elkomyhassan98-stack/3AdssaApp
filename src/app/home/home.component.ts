import { Component } from '@angular/core';
import { Homesection1Component } from "../homesection1/homesection1.component";
import { Homesection2Component } from "../homesection2/homesection2.component";
import { Homesection3Component } from "../homesection3/homesection3.component";
import { Homesection5Component } from "../homesection5/homesection5.component";
import { Homesection4Component } from '../homesection4/homesection4.component';

@Component({
  selector: 'app-home',
  imports: [Homesection1Component, Homesection2Component, Homesection3Component, Homesection4Component, Homesection5Component],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css',
})
export class HomeComponent {

}
