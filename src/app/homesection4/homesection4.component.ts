import { Component } from '@angular/core';
import { CardComponent } from "../card/card.component";
import { blogData } from '../interface/blogdata';
import { BlogDataServices } from '../services/blog-data.services';

@Component({
  selector: 'app-homesection4',
  imports: [CardComponent],
  templateUrl: './homesection4.component.html',
  styleUrl: './homesection4.component.css',
})
export class Homesection4Component {
  posts: blogData[] = [];

  constructor(private blogDataServices: BlogDataServices) { }

  ngOnInit(): void {
    this.posts = this.blogDataServices.getArticles().slice(3, 6)
  }
}
