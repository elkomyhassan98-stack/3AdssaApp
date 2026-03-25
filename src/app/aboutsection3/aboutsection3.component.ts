import { Component } from '@angular/core';
import { AboutarticleComponent } from './aboutarticle/aboutarticle.component';
import { blogData } from '../interface/blogdata';
import { BlogDataServices } from '../services/blog-data.services';

@Component({
  selector: 'app-aboutsection3',
  imports: [AboutarticleComponent],
  templateUrl: './aboutsection3.component.html',
  styleUrl: './aboutsection3.component.css',
})
export class Aboutsection3Component {
  posts: blogData[] = [];

  constructor(private blogDataServices: BlogDataServices) { }

  ngOnInit(): void {
    this.posts = this.blogDataServices.getArticles()
  }
}
