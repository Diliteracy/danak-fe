import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FacilitatorTabletDetailTabComponent } from './facilitator-tablet-detail-tab.component';

describe('FacilitatorTabletDetailTabComponent', () => {
  let component: FacilitatorTabletDetailTabComponent;
  let fixture: ComponentFixture<FacilitatorTabletDetailTabComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FacilitatorTabletDetailTabComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(FacilitatorTabletDetailTabComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
