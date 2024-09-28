import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UserFacilitatorDetailTabComponent } from './user-facilitator-detail-tab.component';

describe('FacilitatorComponent', () => {
  let component: UserFacilitatorDetailTabComponent;
  let fixture: ComponentFixture<UserFacilitatorDetailTabComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UserFacilitatorDetailTabComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(UserFacilitatorDetailTabComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
