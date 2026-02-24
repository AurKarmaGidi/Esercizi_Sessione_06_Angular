import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BottoneComponent } from './bottone';

describe('BottoneComponent', () => {
  let component: BottoneComponent;
  let fixture: ComponentFixture<BottoneComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BottoneComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BottoneComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
