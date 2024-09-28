import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FacilitatorCenterDetailTabComponent } from './facilitator-center-detail-tab.component';

describe('FacilitatorCenterDetailTabComponent', () => {
  let component: FacilitatorCenterDetailTabComponent;
  let fixture: ComponentFixture<FacilitatorCenterDetailTabComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FacilitatorCenterDetailTabComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(FacilitatorCenterDetailTabComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
