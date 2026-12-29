import { ElementRef } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { NumbersOnly } from './numbers-only';

describe('NumbersOnly', () => {
  it('should create an instance', () => {
    TestBed.configureTestingModule({
      providers: [{ provide: ElementRef, useValue: new ElementRef(document.createElement('input')) }],
    });
    const directive = TestBed.runInInjectionContext(() => new NumbersOnly());
    expect(directive).toBeTruthy();
  });
});
