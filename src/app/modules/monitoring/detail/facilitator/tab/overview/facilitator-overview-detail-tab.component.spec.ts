import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FacilitatorOverviewDetailTabComponent } from './facilitator-overview-detail-tab.component';

describe('FacilitatorOverviewDetailTabComponent', () => {
  let component: FacilitatorOverviewDetailTabComponent;
  let fixture: ComponentFixture<FacilitatorOverviewDetailTabComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FacilitatorOverviewDetailTabComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(FacilitatorOverviewDetailTabComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
