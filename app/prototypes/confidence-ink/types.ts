/** A run of words in the answer. `claim` links it to a source check; null means stated plainly. */
export type Run = { text: string; claim: number | null };

/** A check against a source. `source` null means nothing backed the claim. */
export type Claim = { id: number; source: string | null; checkAt: number };
