import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UserTabletDetailTabComponent } from './user-tablet-detail-tab.component';

describe('TabletComponent', () => {
  let component: UserTabletDetailTabComponent;
  let fixture: ComponentFixture<UserTabletDetailTabComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UserTabletDetailTabComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(UserTabletDetailTabComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
