import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProgressCommonTabComponent } from './progress-common-tab.component';

describe('ProgressCommonTabComponent', () => {
  let component: ProgressCommonTabComponent;
  let fixture: ComponentFixture<ProgressCommonTabComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProgressCommonTabComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(ProgressCommonTabComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
