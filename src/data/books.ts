export type Level = 'beginner' | 'intermediate';

export type Book = {
  id: string;
  title: string;
  author: string;
  topic: string;
  level: Level;
};

export const books: Book[] = [
  { id: 'head-first-js', title: 'Head First JavaScript Programming', author: 'Eric Freeman and Elisabeth Robson', topic: 'JavaScript', level: 'beginner' },
  { id: 'eloquent-js', title: 'Eloquent JavaScript', author: 'Marijn Haverbeke', topic: 'JavaScript', level: 'beginner' },
  { id: 'ydkjs', title: "You Don't Know JS Yet", author: 'Kyle Simpson', topic: 'JavaScript', level: 'intermediate' },
  { id: 'effective-ts', title: 'Effective TypeScript', author: 'Dan Vanderkam', topic: 'TypeScript', level: 'intermediate' },
  { id: 'html-css', title: 'HTML and CSS: Design and Build Websites', author: 'Jon Duckett', topic: 'HTML CSS', level: 'beginner' },
  { id: 'clean-code', title: 'Clean Code', author: 'Robert C. Martin', topic: 'Software design', level: 'intermediate' },
    { id: 'js-definitive', title: 'JavaScript: The Definitive Guide', author: 'David Flanagan', topic: 'JavaScript', level: 'intermediate' },
  { id: 'js-kids', title: 'JavaScript for Kids', author: 'Nick Morgan', topic: 'JavaScript', level: 'beginner' },
  { id: 'learning-ts', title: 'Learning TypeScript', author: 'Josh Goldberg', topic: 'TypeScript', level: 'beginner' },
  { id: 'programming-ts', title: 'Programming TypeScript', author: 'Boris Cherny', topic: 'TypeScript', level: 'intermediate' },
  { id: 'learning-react', title: 'Learning React', author: 'Alex Banks and Eve Porcello', topic: 'React', level: 'beginner' },
  { id: 'css-depth', title: 'CSS in Depth', author: 'Keith J. Grant', topic: 'HTML CSS', level: 'intermediate' },
  { id: 'pragmatic', title: 'The Pragmatic Programmer', author: 'David Thomas and Andrew Hunt', topic: 'Software design', level: 'intermediate' },
  { id: 'refactoring', title: 'Refactoring', author: 'Martin Fowler', topic: 'Software design', level: 'intermediate' },
  { id: 'dont-make-me-think', title: "Don't Make Me Think", author: 'Steve Krug', topic: 'Web design', level: 'beginner' },
];