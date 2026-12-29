import type { ToolDefinition, ToolSource } from '@tensorpass/aiconnect';
import { searchBooks } from './searchBooks';

const definitions: ToolDefinition[] = [
  {
    name: 'search_books',
    description: 'Search the store catalogue. Call with no arguments to list every book.',
    inputSchema: {
      type: 'object',
      properties: {
        query: { type: 'string', description: 'Only a topic, title or author, such as JavaScript. Not JS, "book" or a level.' },
        level: { type: 'string', enum: ['beginner', 'intermediate'] },
      },
    },
  },
];

export const bookTools: ToolSource = {
  listTools: async () => definitions,
  async callTool(name, args) {
    if (name !== 'search_books') throw new Error(`Unknown tool ${name}`);

    const query = typeof args.query === 'string' ? args.query : '';
    const level = args.level === 'beginner' || args.level === 'intermediate' ? args.level : undefined;

    return JSON.stringify(searchBooks(query, level));
  },
};