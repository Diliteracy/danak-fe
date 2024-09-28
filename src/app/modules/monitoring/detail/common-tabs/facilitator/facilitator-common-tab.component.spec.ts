import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FacilitatorCommonTabComponent } from './facilitator-common-tab.component';

describe('FacilitatorCommonTabComponent', () => {
  let component: FacilitatorCommonTabComponent;
  let fixture: ComponentFixture<FacilitatorCommonTabComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FacilitatorCommonTabComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(FacilitatorCommonTabComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
