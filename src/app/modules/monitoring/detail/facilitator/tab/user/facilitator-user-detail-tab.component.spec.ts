import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FacilitatorUserDetailTabComponent } from './facilitator-user-detail-tab.component';

describe('FacilitatorUserDetailTabComponent', () => {
  let component: FacilitatorUserDetailTabComponent;
  let fixture: ComponentFixture<FacilitatorUserDetailTabComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FacilitatorUserDetailTabComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(FacilitatorUserDetailTabComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
