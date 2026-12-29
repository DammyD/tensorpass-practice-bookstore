import { useState } from 'react';
import { searchBooks } from './lib/searchBooks';
import { ConnectButton } from '@tensorpass/aiconnect-react';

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
    </main>
  );
}