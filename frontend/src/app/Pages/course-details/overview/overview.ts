import { Component, computed, inject } from '@angular/core';
import { trackOf } from '../../../Core/tracks';
import { CourseDetails } from '../course-details';

@Component({
  selector: 'app-overview',
  styleUrl: './overview.css',
  templateUrl: './overview.html',
})
export class Overview {
  // The parent page has already loaded the course
  course = inject(CourseDetails).course;
  track = computed(() => trackOf(this.course()?.category));
}
