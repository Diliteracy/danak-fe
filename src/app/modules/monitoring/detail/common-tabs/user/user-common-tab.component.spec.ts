import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UserCommonTabComponent } from './user-common-tab.component';

describe('UserCommonTabComponent', () => {
  let component: UserCommonTabComponent;
  let fixture: ComponentFixture<UserCommonTabComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UserCommonTabComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(UserCommonTabComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
