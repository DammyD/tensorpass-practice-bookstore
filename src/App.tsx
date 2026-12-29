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
      <h1>Bookstore</h1>
      <ConnectButton />
      <label>
        Search books{' '}
        <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} />
      </label>

      {results.length === 0 ? (
        <p>No books match. Try a topic such as JavaScript.</p>
      ) : (
        <ul>
          {results.map((book) => (
            <li key={book.id}>
              <strong>{book.title}</strong> by {book.author} ({book.level})
            </li>
          ))}
        </ul>
      )}
      <AiChatInline
        system="You are a bookstore assistant. Always call search_books before recommending. Recommend only books it returns. If none match, say so."
        tools={bookTools}
        suggestions={['Can you recommend a beginner-friendly JavaScript book?']}
        footer="Don't share private details in this chat."
      />
    </main>
  );
}