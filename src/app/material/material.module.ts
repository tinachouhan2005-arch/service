import { NgModule } from "@angular/core";

import{MatButtonModule}from'@angular/material/button'
import{MatCardModule}from'@angular/material/card'
import{MatDividerModule}from"@angular/material/divider"
import{MatSnackBarModule}from'@angular/material/snack-bar'
import{MatDialogModule}from'@angular/material/dialog'



const matArr=[
    MatButtonModule,
    MatCardModule,
    MatDividerModule,
    MatSnackBarModule,
    MatDialogModule
]

@NgModule({
    imports:[
        ...matArr
    ],
    exports:[
        ...matArr
    ]
})

export class MaterialModule{

}