import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CenterOverviewDetailTabComponent } from './center-overview-detail-tab.component';

describe('CenterOverviewDetailTabComponent', () => {
  let component: CenterOverviewDetailTabComponent;
  let fixture: ComponentFixture<CenterOverviewDetailTabComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CenterOverviewDetailTabComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(CenterOverviewDetailTabComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
