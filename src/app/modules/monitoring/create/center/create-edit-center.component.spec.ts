import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CreateEditCenterComponent } from './create-edit-center.component';

describe('CreateCenterComponent', () => {
  let component: CreateEditCenterComponent;
  let fixture: ComponentFixture<CreateEditCenterComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CreateEditCenterComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CreateEditCenterComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
