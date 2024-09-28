import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CreateCenterFacilitatorRelationComponent } from './create-center-facilitator-relation.component';

describe('CreateCenterFacilitatorRelationComponent', () => {
  let component: CreateCenterFacilitatorRelationComponent;
  let fixture: ComponentFixture<CreateCenterFacilitatorRelationComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CreateCenterFacilitatorRelationComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(CreateCenterFacilitatorRelationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
