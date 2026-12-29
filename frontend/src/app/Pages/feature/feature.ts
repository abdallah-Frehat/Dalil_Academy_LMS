import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TRACKS } from '../../Core/tracks';

@Component({
  imports: [RouterLink],
  selector: 'app-feature',
  styleUrl: './feature.css',
  templateUrl: './feature.html',
})
export class Feature {
  readonly tracks = TRACKS;
}
