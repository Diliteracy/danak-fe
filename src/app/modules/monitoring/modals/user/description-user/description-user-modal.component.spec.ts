import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DescriptionUserModalComponent } from './description-user-modal.component';

describe('DescriptionUserModalComponent', () => {
  let component: DescriptionUserModalComponent;
  let fixture: ComponentFixture<DescriptionUserModalComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DescriptionUserModalComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(DescriptionUserModalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
