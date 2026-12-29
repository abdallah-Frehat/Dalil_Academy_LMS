import { Component, computed, input } from '@angular/core';
import { imageUrl } from '../../../Core/image-url';
import { trackOf } from '../../../Core/tracks';

// Shows the course image, or a cover drawn in the colour of its track
@Component({
  selector: 'app-course-cover',
  styleUrl: './course-cover.css',
  template: `
    @if (src(); as url) {
      <img [src]="url" alt="" loading="lazy" />
    } @else {
      <svg [class]="track()?.cssClass ?? 'track-none'" viewBox="0 0 320 180" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <rect width="320" height="180" />
        <path d="M-10 132 H70 Q88 132 98 117 L130 66 Q140 50 160 50 H330" />
        <path class="faint" d="M-10 132 H330" />
        <circle cx="46" cy="132" r="9" />
        <circle cx="196" cy="50" r="9" />
        <circle cx="272" cy="50" r="9" />
      </svg>
    }
  `,
})
export class CourseCover {
  image = input<string | null>();
  category = input<string | null>();
  src = computed(() => imageUrl(this.image()));
  track = computed(() => trackOf(this.category()));
}
