import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PassangerdashboardComponent } from './passangerdashboard.component';

describe('PassangerdashboardComponent', () => {
  let component: PassangerdashboardComponent;
  let fixture: ComponentFixture<PassangerdashboardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PassangerdashboardComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PassangerdashboardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
