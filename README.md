# Pastebin Lite

A simple Pastebin-like application built using Next.js and SQLite.

## Tech Stack
- Next.js
- Node.js
- better-sqlite3
- SQLite

## Features
- Create a paste
- Retrieve a paste by ID
- View count increments on each access

## API Endpoints

### Create Paste
POST /api/paste

Request Body:
```json
{
  "content": "Hello world"
}