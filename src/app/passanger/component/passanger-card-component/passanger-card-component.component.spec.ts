import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PassangerCardComponentComponent } from './passanger-card-component.component';

describe('PassangerCardComponentComponent', () => {
  let component: PassangerCardComponentComponent;
  let fixture: ComponentFixture<PassangerCardComponentComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PassangerCardComponentComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PassangerCardComponentComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
