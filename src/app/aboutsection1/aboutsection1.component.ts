import { Component } from '@angular/core';
import { StateItem } from '../interface/state-item';
import { Cuardsection1Component } from './cuardsection1/cuardsection1.component';

@Component({
  selector: 'app-aboutsection1',
  imports: [Cuardsection1Component],
  templateUrl: './aboutsection1.component.html',
  styleUrl: './aboutsection1.component.css',
})
export class Aboutsection1Component {
  stats: StateItem[] = [
    { icon: 'fa-solid fa-users', value: '+2مليون', lable: 'قارئ شهرياً' },
    { icon: 'fa-solid fa-newspaper ', value: '+500', lable: 'مقالة منشورة' },
    { icon: 'fa-solid fa-pen-nib', value: '+50', lable: 'كاتب خبير' },
    { icon: 'fa-solid fa-book-open', value: '+15', lable: 'تصنيف' }
  ];
}
