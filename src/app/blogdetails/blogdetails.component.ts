import { Component } from '@angular/core';
import { blogData } from '../interface/blogdata';
import { BlogDataServices } from '../services/blog-data.services';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-blogdetails',
  imports: [],
  templateUrl: './blogdetails.component.html',
  styleUrl: './blogdetails.component.css',
})
export class BlogdetailsComponent {
  post?: blogData;
  posts: blogData[] = [];
  constructor(private blogDataServices: BlogDataServices, private route: ActivatedRoute) { };

  ngOnInit(): void {
    this.route.paramMap.subscribe((param) => {
      const slug = param.get('id');
      const foundPost = this.blogDataServices.getArticles().find((p) => p.slug === slug);
      if (foundPost) {
        this.post = foundPost;
      }
      this.posts = this.blogDataServices.getArticles()
    })
  }

}
