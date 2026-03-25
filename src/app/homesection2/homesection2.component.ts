import { Component } from '@angular/core';
import { blogData } from '../interface/blogdata';
import { BlogDataServices } from './../services/blog-data.services';
import { HomearticleComponent } from "./homearticle/homearticle.component";

@Component({
  selector: 'app-homesection2',
  imports: [HomearticleComponent],
  templateUrl: './homesection2.component.html',
  styleUrl: './homesection2.component.css',
})
export class Homesection2Component {
  posts: blogData[] = [];

  constructor(private blogDataServices: BlogDataServices) { }

  ngOnInit(): void {
    this.posts = this.blogDataServices.getArticles().slice(0, 3)
  }

}
