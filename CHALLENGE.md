# TypeScript Code Review Challenge

## Scenario

You've inherited a function that reads a list of user IDs from a JSON file and fetches their profiles from a (mocked) database. The code works for the happy path but has several issues related to **performance**, **type safety**, **error handling**, and **Node.js best practices**.

## Your Task

Open `wrong.ts` and refactor `getUserProfiles` to fix as many issues as you can. You should aim to address:

1. **Async I/O** — The function is `async` but uses a synchronous file read. Why is this a problem, and how would you fix it?
2. **Type Safety** — The code uses `any` in several places. Replace them with proper types.
3. **Concurrency** — The database calls run sequentially. How can you fetch profiles concurrently while still handling individual failures gracefully?
4. **Error Handling** — If one user ID is invalid, the entire function throws. How would you make it resilient so valid profiles are still returned?

## Starter File

```
wrong.ts   <-- Fix this file
```

## Constraints

- Keep the `fetchProfile` function signature and behavior (it throws for id `'3'`).
- The function should still return `Record<string, Profile>` with all successfully fetched profiles.
- You may change imports, types, and the body of `getUserProfiles`.

## Evaluation Criteria

- Correctness
- Explanation of trade-offs (e.g., `Promise.all` vs `Promise.allSettled`)
- Clean, idiomatic TypeScript
