import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CenterCommonTabComponent } from './center-common-tab.component';

describe('CenterCommonTabComponent', () => {
  let component: CenterCommonTabComponent;
  let fixture: ComponentFixture<CenterCommonTabComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CenterCommonTabComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(CenterCommonTabComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
