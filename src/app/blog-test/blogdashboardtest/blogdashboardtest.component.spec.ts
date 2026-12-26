import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BlogdashboardtestComponent } from './blogdashboardtest.component';

describe('BlogdashboardtestComponent', () => {
  let component: BlogdashboardtestComponent;
  let fixture: ComponentFixture<BlogdashboardtestComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ BlogdashboardtestComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BlogdashboardtestComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
