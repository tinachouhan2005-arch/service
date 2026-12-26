import { Component, Inject,OnInit } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';

@Component({
  selector: 'app-get-conformation',
  templateUrl: './get-conformation.component.html',
  styleUrls: ['./get-conformation.component.scss']
})
export class GetConformationComponent implements OnInit {
  msg!:string
  constructor(private _matref : MatDialogRef<GetConformationComponent>,
    @Inject(MAT_DIALOG_DATA)  data :string
  ) { this.msg = data}

  ngOnInit(): void {
  }

  onClose(flag:boolean){
    this._matref.close(flag)
  }

}
