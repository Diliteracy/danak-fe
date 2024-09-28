import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CenterFacilitatorRelationComponent } from './center-facilitator-relation.component';

describe('CenterFacilitatorRelationComponent', () => {
  let component: CenterFacilitatorRelationComponent;
  let fixture: ComponentFixture<CenterFacilitatorRelationComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CenterFacilitatorRelationComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(CenterFacilitatorRelationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
