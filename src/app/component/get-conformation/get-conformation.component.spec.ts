import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GetConformationComponent } from './get-conformation.component';

describe('GetConformationComponent', () => {
  let component: GetConformationComponent;
  let fixture: ComponentFixture<GetConformationComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ GetConformationComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(GetConformationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
