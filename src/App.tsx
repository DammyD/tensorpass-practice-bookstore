import { useState } from 'react';
import { searchBooks } from './lib/searchBooks';
import { ConnectButton } from '@tensorpass/aiconnect-react';
import { AiChatInline } from '@tensorpass/aiconnect-react';
import { bookTools } from './lib/bookTools';

export default function App() {
  const [query, setQuery] = useState('');
  const results = searchBooks(query);

  return (
    <main>
      <h1>Dev Bookshelf</h1>
      <ConnectButton />
      <input
        className="search"
        type="search"
        aria-label="Search books"
        placeholder="Search by title, author or topic"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />

      {results.length === 0 ? (
        <p>No books match. Try a topic such as JavaScript.</p>
      ) : (
        <ul className="shelf">
          {results.map((book) => (
            <li key={book.id} data-topic={book.topic}>
              <a
                href={`https://openlibrary.org/search?q=${encodeURIComponent(book.title)}`}
                target="_blank"
                rel="noreferrer"
              >
                <strong>{book.title}</strong>
                {book.author}, {book.level}
              </a>
            </li>
          ))}
        </ul>
      )}
      <p className="hint">Ask about these books. You may need to sign in to an AI account first.</p>
      <AiChatInline
        system="You are a bookstore assistant. Always call search_books before recommending. Recommend only books it returns. If none match, say so."
        tools={bookTools}
        suggestions={['Can you recommend a beginner-friendly JavaScript book?']}
        footer="Don't share private details in this chat."
      />
    </main>
  );
}