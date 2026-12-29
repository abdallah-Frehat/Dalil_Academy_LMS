import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TRACKS } from '../../Core/tracks';

@Component({
  imports: [RouterLink],
  selector: 'app-footer',
  styleUrl: './footer.css',
  templateUrl: './footer.html',
})
export class Footer {
  readonly currentYear = new Date().getFullYear();
  readonly tracks = TRACKS;
}
