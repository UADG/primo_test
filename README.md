# Primo Test — Zero-Sort 3-Way Merge (TypeScript)

Implements `merge(collection_1, collection_2, collection_3)` in TypeScript to return a single ascending array without using any sort function (`.sort()`, etc.).

## Input Assumptions
- `collection_1`: sorted ascending (`min` → `max`)
- `collection_2`: sorted descending (`max` → `min`)
- `collection_3`: sorted ascending (`min` → `max`)

## Approach
Uses a 3-pointer merge:
- `i` walks `collection_1` forward
- `j` walks `collection_2` backward (from `length - 1` down to `0`)
- `k` walks `collection_3` forward

- **Time Complexity:** $O(n_1 + n_2 + n_3)$
- **Space Complexity:** $O(n_1 + n_2 + n_3)$ (does not mutate input arrays)

## Project Structure
```text
.
├── src/
│   ├── index.ts
│   └── merge.ts
├── test/
│   └── merge.test.ts
├── .gitignore
├── package.json
└── tsconfig.json
```

## Setup
```bash
npm install
```

## Run & Test
```bash
npm start        # run sample output via tsx
npm run build    # compile TypeScript to dist/
npm test         # run unit tests with Vitest
```