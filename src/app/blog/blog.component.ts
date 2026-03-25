import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { blogData } from '../interface/blogdata';
import { BlogDataServices } from './../services/blog-data.services';
import { CardComponent } from "../card/card.component";
import { RouterLink } from "@angular/router";


@Component({
  selector: 'app-blog',
  imports: [CardComponent, FormsModule, RouterLink],

  templateUrl: './blog.component.html',
  styleUrl: './blog.component.css',
})
export class BlogComponent implements OnInit {
  category = [
    { name: "جميع المقالات" },
    { name: "إضاءة" },
    { name: "بورتريه" },
    { name: "مناظر طبيعية" },
    { name: "تقنيات" },
    { name: "معدات" }
  ];

  selectedCategory = 'جميع المقالات';

  posts: blogData[] = [];
  filteredPostsArray: blogData[] = [];
  paginatedPostsArray: blogData[] = [];
  pageNumbers: number[] = [];
  curentPage = 1;
  postsPerCard = 6;
  totalPage = 0;
  searchTerm = '';
  constructor(private blogDataServices: BlogDataServices) { };

  ngOnInit(): void {
    this.posts = this.blogDataServices.getArticles();
    console.log(this.posts)
    this.filterPosts()
    // this.route.queryParams.subscribe((params) => {
    //   const category = params['category']
    //   this.filterPosts(category)
    // })
  }
  filterPosts(category?: string) {
    this.selectedCategory = category || this.selectedCategory;

    this.filteredPostsArray = this.posts.filter((p) => {
      const matcCategory = this.selectedCategory === 'جميع المقالات' || p.category === this.selectedCategory;
      const matchSearch =
        p.title.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
        p.excerpt.toLowerCase().includes(this.searchTerm.toLowerCase())
      return matcCategory && matchSearch;
    })
    console.log(this.filteredPostsArray)
    this.totalPage = Math.ceil(this.filteredPostsArray.length / this.postsPerCard);
    console.log(this.totalPage)
    this.pageNumbers = [...Array(this.totalPage).keys()].map((i) => i + 1);
    this.curentPage = 1;
    this.paginatedPost()
  }
  paginatedPost(page?: number) {
    if (page) this.curentPage = page;
    const start = (this.curentPage - 1) * this.postsPerCard;
    const end = start + this.postsPerCard;
    this.paginatedPostsArray = this.filteredPostsArray.slice(start, end)
  }
  clearInput() {
    this.searchTerm = '';
    this.selectedCategory = 'جميع المقالات';
    this.filterPosts()
  }
}
