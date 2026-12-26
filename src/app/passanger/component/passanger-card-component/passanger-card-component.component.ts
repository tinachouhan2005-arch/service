import { Component, ElementRef, EventEmitter, Input, OnInit, Output, ViewChild } from '@angular/core';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { GetConformationComponent } from 'src/app/component/get-conformation/get-conformation.component';
import { Ipassenger } from 'src/app/models/passenger';
import { PassengerService } from 'src/app/service/passenger.service';

@Component({
  selector: 'app-passanger-card-component',
  templateUrl: './passanger-card-component.component.html',
  styleUrls: ['./passanger-card-component.component.scss']
})
export class PassangerCardComponentComponent implements OnInit {
  @Input()passObj ! : Ipassenger
  isInEditMode:boolean = false
  @ViewChild('fullname') fullname ! : ElementRef
  @Output()emitRemovePass:EventEmitter<boolean> = new EventEmitter<boolean>()
  constructor(private _passService :PassengerService,
    private _matdialog : MatDialog
  ) { }
  ngOnInit(): void {
  }

  onUpdate(){
    let updateObj : Ipassenger={
      ...this.passObj,
      fullname : this.fullname.nativeElement.value
    }
    this._passService.updatedPassengers(updateObj)
    this.isInEditMode=false
  }

  onRemove(id:number){
    let config = new MatDialogConfig()
    config.width='400px'
    config.disableClose=true
    config.data=`Are you sure you want to delete this passanger with id ${id}`
    let matref = this._matdialog.open(GetConformationComponent,config)
    matref.afterClosed()
    .subscribe(res=>{
      if(res){
        this._passService.removePass(id)
        this.emitRemovePass.emit(true) 
      }
    })
  }

}
