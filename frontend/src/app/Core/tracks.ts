export interface Track {
  code: 'FS' | 'QA' | 'Data';
  name: string;
  cssClass: string;
  summary: string;
  topics: string[];
}

// Codes match the Category values accepted by the API
export const TRACKS: Track[] = [
  {
    code: 'FS',
    name: 'Full Stack',
    cssClass: 'track-fs',
    summary: 'Build web applications end to end, from the interface to the API and the database.',
    topics: ['Frontend and backend fundamentals', 'APIs and databases', 'Real-world projects'],
  },
  {
    code: 'QA',
    name: 'Quality Assurance',
    cssClass: 'track-qa',
    summary: 'Learn the testing methods, automation and habits that ship reliable software.',
    topics: ['Manual and automated testing', 'Test design and planning', 'Quality workflows'],
  },
  {
    code: 'Data',
    name: 'Data Science',
    cssClass: 'track-data',
    summary: 'Turn raw data into insight with practical analysis and visualization.',
    topics: ['Data analysis foundations', 'Visualization and reporting', 'Hands-on datasets'],
  },
];

export const trackOf = (code?: string | null) => TRACKS.find((t) => t.code === code);
