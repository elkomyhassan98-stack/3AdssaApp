import { Component, Input } from '@angular/core';
import { blogData } from '../interface/blogdata';

@Component({
  selector: 'app-card',
  imports: [],
  templateUrl: './card.component.html',
  styleUrl: './card.component.css',
})
export class CardComponent {
  @Input() post!: blogData;
}
