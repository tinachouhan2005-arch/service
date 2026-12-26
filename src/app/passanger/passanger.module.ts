import { NgModule } from "@angular/core";
import { PassangerdashboardComponent } from './component/passangerdashboard/passangerdashboard.component';
import { PassangerCardComponentComponent } from './component/passanger-card-component/passanger-card-component.component';
import { PassangerCountComponentComponent } from './component/passanger-count-component/passanger-count-component.component';
import { MaterialModule } from "../material/material.module";
import { CommonModule } from "@angular/common";
import { GetConformationComponent } from "../component/get-conformation/get-conformation.component";






@NgModule({
    declarations:[
    PassangerdashboardComponent,
    PassangerCardComponentComponent,
    PassangerCountComponentComponent,
    GetConformationComponent
  ],
    imports:[MaterialModule,
        CommonModule
    ],
    exports:[PassangerdashboardComponent],
    providers:[]
})


export class PassengerModule{
    constructor(){
        console.log('Passenger Module Downloaded')
    }
}