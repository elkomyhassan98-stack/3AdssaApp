import { Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { AboutComponent } from './about/about.component';
import { BlogComponent } from './blog/blog.component';
import { NotfoundComponent } from './notfound/notfound.component';
import { BlogdetailsComponent } from './blogdetails/blogdetails.component';

export const routes: Routes = [
  { path: "", redirectTo: "home", pathMatch: "full" },
  { path: "home", component: HomeComponent, title: "Home Page" },
  { path: "about", component: AboutComponent, title: "About Page" },
  { path: "blog", component: BlogComponent, title: "Blog Page" },
  { path: "blog/:id", component: BlogdetailsComponent, title: "Blog Details" },
  { path: "**", component: NotfoundComponent, title: "NotFound Page" }
];
