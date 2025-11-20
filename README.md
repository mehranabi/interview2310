#### Our Tech-stack:

- Next.js
- Node.js
- TypeScript
- Firebase (Auth, Firestore, Storage, AppHosting, Cloud Functions)
- Serverless
- Docker
- Timezone management
- Github CI/CD and Actions
- Monorepo (Nx)

#### Theoretical Questions:

- Difference of NoSQL vs SQL, pros and cons?
- Design an analytical system with noSQL?
- What are the trade-offs of embedding vs referencing in noSql?
- How would you model multi-tenancy in noSql?
- Pros of App Router with RSC?
- How do you decide to use a npm package or write your own code?

### On-Prem setup

#### Firebase

Create an event dispatching system via Firebase Functions.
https://firebase.google.com/docs/functions/firestore-events#function_triggers

#### Data Structure

Requirements:

- Tenants have rooms; users can book time slots (start/end, timezone).
- Prevent overlapping bookings per room.
- Support recurring bookings (RRULE-like).

Queries to optimize:

- For a given (tenantId, roomId, range), list bookings (paginated by startAt).
- For (tenantId, userId), upcoming bookings next 30 days.
- For (tenantId), rooms available in a time window.
- Admin: count bookings per room per day (fast).

Constraints:

- 1MB doc limit, no server-side joins, “in” and “array-contains-any” 10-limit.
- Soft delete; audit trail.
- High-concurrency at hour marks (avoid hot documents).
