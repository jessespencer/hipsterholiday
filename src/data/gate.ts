// Santa's secret key: the word guests type on the home page to get into the site.
// Only its SHA-256 hash lives here. Change it with: node scripts/set-key.mjs "new key"
// Case, spaces and punctuation don't matter ("Candy Cane!" = "candycane").
// Changing the key locks everyone out until they enter the new one.
// It's a friendly gate, not real security: the pages are still static files.
export const KEY_HASH = 'c0dcbf063af60b2e84613079d09be076979a91b8e03a237cc3c67753b7701eba';

// Where a browser remembers that it's been let in
export const UNLOCK_STORAGE = 'hh-unlocked';
