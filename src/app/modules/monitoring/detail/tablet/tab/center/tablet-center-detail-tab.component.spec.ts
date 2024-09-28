import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TabletCenterDetailTabComponent } from './tablet-center-detail-tab.component';

describe('TabletCenterDetailTabComponent', () => {
  let component: TabletCenterDetailTabComponent;
  let fixture: ComponentFixture<TabletCenterDetailTabComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TabletCenterDetailTabComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(TabletCenterDetailTabComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
