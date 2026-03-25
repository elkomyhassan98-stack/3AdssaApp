import { Component, Input } from '@angular/core';
import { blogData } from '../../interface/blogdata';

@Component({
  selector: 'app-aboutarticle',
  imports: [],
  templateUrl: './aboutarticle.component.html',
  styleUrl: './aboutarticle.component.css',
})
export class AboutarticleComponent {
  @Input() post!: blogData;
}
