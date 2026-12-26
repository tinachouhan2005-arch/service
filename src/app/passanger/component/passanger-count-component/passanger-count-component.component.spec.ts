import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PassangerCountComponentComponent } from './passanger-count-component.component';

describe('PassangerCountComponentComponent', () => {
  let component: PassangerCountComponentComponent;
  let fixture: ComponentFixture<PassangerCountComponentComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PassangerCountComponentComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PassangerCountComponentComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
