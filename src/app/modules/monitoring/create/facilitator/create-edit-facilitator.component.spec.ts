import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CreateEditFacilitatorComponent } from './create-edit-facilitator.component';

describe('CreateFacilitatorComponent', () => {
  let component: CreateEditFacilitatorComponent;
  let fixture: ComponentFixture<CreateEditFacilitatorComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CreateEditFacilitatorComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CreateEditFacilitatorComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
