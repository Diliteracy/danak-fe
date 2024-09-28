import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TabletUserDetailTabComponent } from './tablet-user-detail-tab.component';

describe('TabletUserDetailTabComponent', () => {
  let component: TabletUserDetailTabComponent;
  let fixture: ComponentFixture<TabletUserDetailTabComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TabletUserDetailTabComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(TabletUserDetailTabComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
