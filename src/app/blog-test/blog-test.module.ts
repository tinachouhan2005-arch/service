import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { BlogService } from "../service/blog.service";
import { BlogdashboardtestComponent } from './blogdashboardtest/blogdashboardtest.component';






@NgModule({
    declarations:[
    
  
    BlogdashboardtestComponent
  ],
    imports:[
        CommonModule
    ],
    providers:[BlogService]
})

export class BlogTestModule{}