export type Level = 'beginner' | 'intermediate';

export type Book = {
  id: string;
  title: string;
  author: string;
  topic: string;
  level: Level;
};

// Levels are my own rough labels, adjust them as you see fit
export const books: Book[] = [
  { id: 'head-first-js', title: 'Head First JavaScript Programming', author: 'Eric Freeman and Elisabeth Robson', topic: 'JavaScript', level: 'beginner' },
  { id: 'eloquent-js', title: 'Eloquent JavaScript', author: 'Marijn Haverbeke', topic: 'JavaScript', level: 'beginner' },
  { id: 'ydkjs', title: "You Don't Know JS Yet", author: 'Kyle Simpson', topic: 'JavaScript', level: 'intermediate' },
  { id: 'effective-ts', title: 'Effective TypeScript', author: 'Dan Vanderkam', topic: 'TypeScript', level: 'intermediate' },
  { id: 'html-css', title: 'HTML and CSS: Design and Build Websites', author: 'Jon Duckett', topic: 'HTML CSS', level: 'beginner' },
  { id: 'clean-code', title: 'Clean Code', author: 'Robert C. Martin', topic: 'Software design', level: 'intermediate' },
];