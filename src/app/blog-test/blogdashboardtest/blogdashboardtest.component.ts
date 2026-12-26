import { Component, OnInit } from '@angular/core';
import { BlogService } from 'src/app/service/blog.service';

@Component({
  selector: 'app-blogdashboardtest',
  templateUrl: './blogdashboardtest.component.html',
  styleUrls: ['./blogdashboardtest.component.scss'],
  providers:[BlogService]
})
export class BlogdashboardtestComponent implements OnInit {

  constructor() { }

  ngOnInit(): void {
  }

}
