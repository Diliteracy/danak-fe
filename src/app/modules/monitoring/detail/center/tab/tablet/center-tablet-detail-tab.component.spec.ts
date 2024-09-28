import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CenterTabletDetailTabComponent } from './center-tablet-detail-tab.component';

describe('CenterTabletDetailTabComponent', () => {
  let component: CenterTabletDetailTabComponent;
  let fixture: ComponentFixture<CenterTabletDetailTabComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CenterTabletDetailTabComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(CenterTabletDetailTabComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
