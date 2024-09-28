import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CenterUserDetailTabComponent } from './center-user-detail-tab.component';

describe('CenterUserDetailTabComponent', () => {
  let component: CenterUserDetailTabComponent;
  let fixture: ComponentFixture<CenterUserDetailTabComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CenterUserDetailTabComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(CenterUserDetailTabComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
