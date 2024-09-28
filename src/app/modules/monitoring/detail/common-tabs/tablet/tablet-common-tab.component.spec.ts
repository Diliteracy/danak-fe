import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TabletCommonTabComponent } from './tablet-common-tab.component';

describe('TabletCommonTabComponent', () => {
  let component: TabletCommonTabComponent;
  let fixture: ComponentFixture<TabletCommonTabComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TabletCommonTabComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(TabletCommonTabComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
