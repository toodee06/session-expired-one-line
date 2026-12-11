import { mkdirSync, writeFileSync } from 'node:fs';

mkdirSync('/output', { recursive: true });
writeFileSync('/output/entry.txt', "Your session has expired. The form you spent forty minutes perfecting now exists only in your memory. Please log in again — the password, of course, is the one you just changed.");
