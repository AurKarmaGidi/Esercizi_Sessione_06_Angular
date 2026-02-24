import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Messaggio } from './messaggio';

describe('Messaggio', () => {
  let component: Messaggio;
  let fixture: ComponentFixture<Messaggio>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Messaggio]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Messaggio);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
