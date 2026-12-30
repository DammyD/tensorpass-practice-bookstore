# Dev Bookshelf

[![Netlify Status](https://api.netlify.com/api/v1/badges/fc8cdf67-8357-4bbe-825a-0214b4490bfe/deploy-status)](https://app.netlify.com/projects/tensorpass-practice-bookstore/deploys)

A small catalogue of web development books, with an AI assistant that runs on the visitor's own AI account, built with TensorPass.

**Live demo:** (https://tensorpass-practice-bookstore.netlify.app/)

## Features

- Search by title, author, topic or level
- Each book links to a title search on Open Library
- A chat assistant that searches the catalogue before recommending books

## Stack

React, TypeScript, Vite, TensorPass AI Connect, Netlify

## How the assistant works

The visitor's model calls a `search_books` tool that runs in the browser. The tool uses the same `searchBooks` function as the search bar, so both read one catalogue. No separate backend or AI provider key is needed for this project.

## Run it locally

```bash
npm install
```

Create `.env.local`:

```
VITE_TENSORPASS_SITE_KEY=your_site_key
```

Then run `npm run dev`. To deploy, set the same variable in Netlify before building.

![site overview](/src/assets/Screenshot%202026-12-29%20150129.png)
![site overview](/src/assets/Screenshot%202026-12-29%20150212.png)


## Manual tests

The application was tested on the live deployment
to verify catalogue search and AI assistant responses.

| Test Case | Expected Result | Actual Result | Status |
|---|---|---|---|
| Beginner JavaScript recommendation | Return beginner JavaScript books from the catalogue | Returned three beginner-friendly JavaScript books available in the catalogue | PASS |
| Python book availability | Inform the user when no Python books are available | Assistant confirmed that no Python books were available | PASS |
| Rust book availability | Inform the user when no Rust books are available | Assistant confirmed that no Rust books were available | PASS |

## Limitations

- Visitors may need to sign in to an AI account before the assistant answers questions
- The system prompt reduces invented recommendations but cannot guarantee it
- The catalogue is small and hard-coded, and the levels are my own rough labels
- This is not a shop, there are no prices or checkout. Its a developer bookshelf

Author: Blessing Dawodu