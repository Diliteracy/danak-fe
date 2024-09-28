import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CenterFacilitatorDetailTabComponent } from './center-facilitator-detail-tab.component';

describe('CenterFacilitatorDetailTabComponent', () => {
  let component: CenterFacilitatorDetailTabComponent;
  let fixture: ComponentFixture<CenterFacilitatorDetailTabComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CenterFacilitatorDetailTabComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(CenterFacilitatorDetailTabComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
