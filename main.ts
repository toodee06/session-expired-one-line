import { mkdirSync, writeFileSync } from 'node:fs';

mkdirSync('/output', { recursive: true });
writeFileSync('/output/entry.txt', "Sorry, your session has expired. Forty minutes of unsaved work just became a story you'll tell support. Please log in again — if you remember the password.");
