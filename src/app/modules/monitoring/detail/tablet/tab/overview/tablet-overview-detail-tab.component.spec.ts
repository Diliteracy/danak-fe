import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TabletOverviewDetailTabComponent } from './tablet-overview-detail-tab.component';

describe('TabletOverviewDetailTabComponent', () => {
  let component: TabletOverviewDetailTabComponent;
  let fixture: ComponentFixture<TabletOverviewDetailTabComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TabletOverviewDetailTabComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(TabletOverviewDetailTabComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
