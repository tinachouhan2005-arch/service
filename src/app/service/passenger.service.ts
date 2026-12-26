import { Injectable } from '@angular/core';
import { Ipassenger } from '../models/passenger';
import { SnackbarService } from './snackbar.service';

@Injectable({
  providedIn: 'root'
})
export class PassengerService {
  passengerArray: Array<Ipassenger> = [
    {
      id: 1,
      fullname: 'Stephen',
      checkedIn: true,
      checkInDate: 1490742000000,
      children: null
    },
    {
      id: 2,
      fullname: 'Rose',
      checkedIn: false,
      checkInDate: null,
      children: [
        { name: 'Ted', age: 12 },
        { name: 'Chloe', age: 7 }
      ]
    },
    {
      id: 3,
      fullname: 'James',
      checkedIn: true,
      checkInDate: 1491606000000,
      children: null
    },
    {
      id: 4,
      fullname: 'Louise',
      checkedIn: true,
      checkInDate: 1488412800000,
      children: [{ name: 'Jessica', age: 1 }]
    },
    {
      id: 5,
      fullname: 'Tina',
      checkedIn: false,
      checkInDate: null,
      children: null
    }
  ]
  constructor(private _snackbar : SnackbarService) { }
  fetchPassengers(){
    return this.passengerArray
  }

  updatedPassengers(updatepass:Ipassenger){
    let getIndex = this.passengerArray.findIndex( p => p.id === updatepass.id)
    this.passengerArray[getIndex]=updatepass
    this._snackbar.showSnackBar(`The passanger with id ${updatepass.id} is updated successfully!!`)
  }

  removePass(id:number){
    let removeIndex = this.passengerArray.findIndex(p => p.id === id)
    this.passengerArray.splice(removeIndex,1)
    this._snackbar.showSnackBar(`The passanger with id ${id} is removed successfully!!!`)
  }
}
