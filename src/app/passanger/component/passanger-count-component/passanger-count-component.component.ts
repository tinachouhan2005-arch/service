import { Component, OnInit , Input} from '@angular/core';

@Component({
  selector: 'app-passanger-count-component',
  templateUrl: './passanger-count-component.component.html',
  styleUrls: ['./passanger-count-component.component.scss']
})
export class PassangerCountComponentComponent implements OnInit {
  @Input()totalCount ! : number
  @Input()checkinCount ! : number
  constructor() { }

  ngOnInit(): void {
  }

}
