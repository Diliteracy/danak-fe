import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UserCenterDetailTabComponent } from './user-center-detail-tab.component';

describe('CenterComponent', () => {
  let component: UserCenterDetailTabComponent;
  let fixture: ComponentFixture<UserCenterDetailTabComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UserCenterDetailTabComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(UserCenterDetailTabComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
