import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Savedstudents } from './savedstudents';

describe('Savedstudents', () => {
  let component: Savedstudents;
  let fixture: ComponentFixture<Savedstudents>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Savedstudents]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Savedstudents);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});