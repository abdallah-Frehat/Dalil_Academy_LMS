import { signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { CourseDetails } from '../course-details';
import { Overview } from './overview';

describe('Overview', () => {
  it('shows the description of the parent course', async () => {
    await TestBed.configureTestingModule({
      imports: [Overview],
      providers: [
        { provide: CourseDetails, useValue: { course: signal({ description: 'Learn testing', category: 'QA' }) } },
      ],
    }).compileComponents();
    const fixture = TestBed.createComponent(Overview);
    await fixture.whenStable();
    expect(fixture.nativeElement.textContent).toContain('Learn testing');
    expect(fixture.nativeElement.textContent).toContain('Quality Assurance');
  });
});
