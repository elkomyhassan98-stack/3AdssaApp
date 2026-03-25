import { Component, Input, input } from '@angular/core';
import { blogData } from '../../interface/blogdata';

@Component({
  selector: 'app-homearticle',
  imports: [],
  templateUrl: './homearticle.component.html',
  styleUrl: './homearticle.component.css',
})
export class HomearticleComponent {
  @Input() post!: blogData;
}
