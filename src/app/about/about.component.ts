import { Component } from '@angular/core';
import { blogData } from '../interface/blogdata';
import { BlogDataServices } from '../services/blog-data.services';
import { Aboutsection3Component } from '../aboutsection3/aboutsection3.component';
import { Aboutsection2Component } from "../aboutsection2/aboutsection2.component";
import { Aboutsection1Component } from '../aboutsection1/aboutsection1.component';
import { Aboutsection4Component } from '../aboutsection4/aboutsection4.component';

@Component({
  selector: 'app-about',
  imports: [Aboutsection3Component, Aboutsection2Component, Aboutsection1Component, Aboutsection4Component],
  templateUrl: './about.component.html',
  styleUrl: './about.component.css',
})
export class AboutComponent {

}
