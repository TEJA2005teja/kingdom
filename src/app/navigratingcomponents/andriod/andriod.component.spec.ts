import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AndriodComponent } from './andriod.component';

describe('AndriodComponent', () => {
  let component: AndriodComponent;
  let fixture: ComponentFixture<AndriodComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [AndriodComponent]
    });
    fixture = TestBed.createComponent(AndriodComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
