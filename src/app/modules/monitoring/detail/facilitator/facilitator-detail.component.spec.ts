import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FacilitatorDetailComponent } from './facilitator-detail.component';

describe('UserDetailComponent', () => {
  let component: FacilitatorDetailComponent;
  let fixture: ComponentFixture<FacilitatorDetailComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FacilitatorDetailComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FacilitatorDetailComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
