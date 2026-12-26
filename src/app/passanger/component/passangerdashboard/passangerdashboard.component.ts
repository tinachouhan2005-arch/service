import { Component, OnInit } from '@angular/core';
import { Ipassenger } from 'src/app/models/passenger';
import { PassengerService } from 'src/app/service/passenger.service';

@Component({
  selector: 'app-passangerdashboard',
  templateUrl: './passangerdashboard.component.html',
  styleUrls: ['./passangerdashboard.component.scss']
})
export class PassangerdashboardComponent implements OnInit {
  passArr:Array<Ipassenger>=[]
  checkArr : Array<Ipassenger>=[]
  constructor(private _passengerService : PassengerService) { }

  ngOnInit(): void {
    this.getPassengers()
    this.getChecinPass()
    this.getRemovePass(false)
    
  }

  getPassengers(){
    this.passArr = this._passengerService.fetchPassengers()
  }

  getChecinPass(){
    this.checkArr = this.passArr.filter(p => p.checkedIn)
  }

  getRemovePass(eve:boolean){
    this.getChecinPass()
  }
}
