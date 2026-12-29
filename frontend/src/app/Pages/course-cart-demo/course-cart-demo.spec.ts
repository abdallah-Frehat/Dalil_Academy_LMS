import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { provideRouter } from '@angular/router';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CourseCartDemo } from './course-cart-demo';

describe('CourseCartDemo', () => {
  let component: CourseCartDemo;
  let fixture: ComponentFixture<CourseCartDemo>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CourseCartDemo],
      providers: [provideRouter([]), provideHttpClient(), provideHttpClientTesting()],
    }).compileComponents();

    fixture = TestBed.createComponent(CourseCartDemo);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
