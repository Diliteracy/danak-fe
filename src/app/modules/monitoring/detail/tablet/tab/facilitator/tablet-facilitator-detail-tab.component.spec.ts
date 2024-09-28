import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TabletFacilitatorDetailTabComponent } from './tablet-facilitator-detail-tab.component';

describe('TabletFacilitatorDetailTabComponent', () => {
  let component: TabletFacilitatorDetailTabComponent;
  let fixture: ComponentFixture<TabletFacilitatorDetailTabComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TabletFacilitatorDetailTabComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(TabletFacilitatorDetailTabComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
