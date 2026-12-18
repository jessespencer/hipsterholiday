// Santa's secret key: the word guests type on the home page to get into the site.
// Only its SHA-256 hash lives here. Change it with: node scripts/set-key.mjs "new key"
// Case, spaces and punctuation don't matter ("Candy Cane!" = "candycane").
// Changing the key locks everyone out until they enter the new one.
// It's a friendly gate, not real security: the pages are still static files.
export const KEY_HASH = 'd8f3f6ca201393ea0def66d8a746f1fbe7ef273861c7bcb2b332a1862aa83a19';

// Where a browser remembers that it's been let in
export const UNLOCK_STORAGE = 'hh-unlocked';
