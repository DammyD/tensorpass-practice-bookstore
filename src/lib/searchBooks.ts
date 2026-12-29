import { books, type Level } from '../data/books';

export function searchBooks(query = '', level?: Level) {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);

  return books.filter((book) => {
    const text = `${book.title} ${book.author} ${book.topic}`.toLowerCase();
    return (!level || book.level === level) && words.every((word) => text.includes(word));
  });
}