import { http, HttpResponse } from 'msw'
import { setupServer } from 'msw/node'
import { handlers } from './handlers.js'

const handlersExternos = [
  http.get('https://openlibrary.org/search.json', () => HttpResponse.json({ docs: [{ cover_i: 12345 }] })),
]

export const server = setupServer(...handlers, ...handlersExternos)
