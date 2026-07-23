import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FeaturedPackages } from './featured-packages';

describe('FeaturedPackages', () => {
  let component: FeaturedPackages;
  let fixture: ComponentFixture<FeaturedPackages>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FeaturedPackages],
    }).compileComponents();

    fixture = TestBed.createComponent(FeaturedPackages);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
