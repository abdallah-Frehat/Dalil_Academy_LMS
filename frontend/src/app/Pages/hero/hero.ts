import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  imports: [RouterLink],
  selector: 'app-hero',
  styleUrl: './hero.css',
  templateUrl: './hero.html',
})
export class Hero {
  readonly routes = [
    { name: 'Full Stack', y: 88, color: '#6cabff', stops: ['Frontend', 'APIs', 'Databases'] },
    { name: 'Quality Assurance', y: 210, color: '#3fd0b1', stops: ['Test design', 'Manual', 'Automation'] },
    { name: 'Data Science', y: 332, color: '#ff9466', stops: ['Datasets', 'Analysis', 'Reporting'] },
  ];
}
