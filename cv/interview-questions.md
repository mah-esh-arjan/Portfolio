# Interview prep, based on your CV

Answer each out loud in your own words. The hints are checkpoints, not scripts. Where a question asks "you", prepare a real example from your work.

**Priority:** sections 1, 2, 3 and 6 are the most likely to be asked.

## 1. Introduction and career

1. Tell me about yourself. *(60–90 seconds: Laravel start, now React + Java, what you want next.)*
2. You joined as a Laravel developer. How did you move to React and Java?
3. Are you stronger on frontend or backend? *(Be honest: React is your daily work, Java is mostly CRUD.)*
4. Why are you looking to leave?
5. Which feature are you proudest of? What was hard, and what did you do personally?
6. Describe a difficult bug. How did you find the root cause?
7. Tell me about a disagreement with a teammate, designer or backend developer.

## 2. React

1. What causes a re-render? How do you find unnecessary ones? *(State, parent render, context; React Profiler.)*
2. `useEffect`: when does it run, what is cleanup for, when should you not use it?
3. `useMemo` vs `useCallback` vs `React.memo`?
4. Why do lists need stable keys? Why not the index?
5. Controlled vs uncontrolled inputs? Which does React Hook Form prefer, and why is it fast? *(Uncontrolled, refs, fewer re-renders.)*
6. Redux vs Context vs TanStack Query: what belongs where? *(Server state vs client state.)*
7. `staleTime` vs `gcTime`? What is a query key? When do you invalidate?
8. How would you do an optimistic update and roll it back?
9. How do code splitting and `lazy`/`Suspense` work? How did you measure the gain?
10. Debounce vs throttle? **Write a debounce function by hand.**
11. How does server-side pagination work with TanStack Table? Why keep page and filters in the URL?
12. How do you validate with Zod? How do you show server errors on form fields? *(`setError`.)*
13. CSR vs SSR?

## 3. JavaScript and TypeScript

1. Explain the event loop, microtasks and macrotasks.
2. `Promise.all` vs `allSettled` vs `race`?
3. What is a closure? Where have you used one?
4. `type` vs `interface`? `unknown` vs `any`? What are generics?
5. How does `z.infer` help?
6. **Asynchronous API call:** what is it? *Keep two ideas apart:* non-blocking calls in code (`fetch` with `await`), and async communication between services, where the caller does not wait for the work to finish (queue or Kafka, `202 Accepted`, then polling or a callback).

## 4. RTL, translation and theming

1. How did you implement RTL? *(`dir="rtl"`, logical CSS such as `margin-inline-start`, mirrored icons.)*
2. What breaks most often in RTL? *(Tables, charts, icons, mixed Arabic and numbers.)*
3. How is configuration-based translation organised? How do you handle a missing key?
4. How does your dark theme work, and how do you avoid a flash on load?

## 5. Authentication and security

1. How does TOTP work? *(Shared secret + current 30-second time step, HMAC, 6 digits. No network needed.)*
2. TOTP vs SMS or email OTP? Which is safer and why?
3. What happens with clock drift, code reuse or brute force?
4. How is a JWT structured? Is it encrypted? *(Usually signed, not encrypted.)*
5. Where do you store tokens? `localStorage` vs `HttpOnly` cookie?
6. Authentication vs authorization? How do you hide actions a user cannot perform, and why is that not enough?
7. What are XSS, CSRF, SQL injection and CORS?
8. How does bcrypt differ from encryption?

## 6. Java (you list it, so expect basics)

1. `interface` vs abstract class? `==` vs `equals()`? Why override `hashCode` too?
2. `ArrayList` vs `LinkedList`? How does `HashMap` work?
3. Checked vs unchecked exceptions?
4. What is dependency injection? What do `@RestController`, `@Service` and `@Repository` do?
5. Walk me through one CRUD request from controller to database.
6. How do you validate requests and handle errors globally? *(`@Valid`, `@ControllerAdvice`.)*
7. What does `@Transactional` do?
8. What is the N+1 problem in JPA, and how do you fix it?

## 7. Laravel and PHP

1. Describe the request lifecycle.
2. What is middleware? How does throttling work?
3. Eager vs lazy loading? *(Eager loading with `with()` fixes N+1. On your old CV "lazy loading relations" was listed as an optimisation, so be precise about this.)*
4. What are service containers and service providers?
5. What are queues and jobs used for?
6. PUT vs PATCH? Which status codes for create, validation error, unauthenticated, forbidden?

## 8. Database

1. What is an index? When does it hurt? How do composite indexes order columns?
2. How do you find a slow query? *(`EXPLAIN`, slow query log.)*
3. Types of joins? `WHERE` vs `HAVING`?
4. What is a transaction? What does ACID mean?
5. Offset vs cursor pagination?

## 9. Payments and email (eSewa, Khalti, SMTP)

1. Walk through a payment from checkout to confirmation.
2. Why must the server verify the payment instead of trusting the redirect? *(The user can fake it. Use the gateway's verification or status API and compare amount and order ID.)*
3. What if the user pays but never returns to your site?
4. How do you stop one payment being processed twice? *(Unique transaction ID, idempotency.)*
5. Why send email through a queue?
6. Where did the cart persist, and how did you keep prices trustworthy?

## 10. Docker, Nginx, CDN, CI/CD, monorepo

1. Image vs container?
2. Explain a Dockerfile you have seen. Why does instruction order matter? *(Layer caching.)* What is a multi-stage build?
3. `CMD` vs `ENTRYPOINT`?
4. What does Docker Compose add? How do containers reach each other? *(By service name on a shared network.)* What are volumes for?
5. What does Nginx do in your setup? *(Static files, reverse proxy.)* How do you serve a React app so a refresh on a nested route does not 404? *(`try_files ... /index.html`.)*
6. What is a CDN? How do you replace a cached image? *(Versioned file names or cache purge.)*
7. What stages does your Jenkins pipeline have? What happens when a test fails?
8. **What tests did you write?** Know the framework, what you mocked and one example. *(Unit vs integration vs end to end.)*
9. Why a monorepo? What are the downsides?
10. Which parts of the Docker and Jenkins setup did *you* write? *(Answer exactly.)*

## 11. Currently learning

It is fine to say "I'm still learning this". Give the idea, then what you have tried.

1. Monolith vs microservices: when would you not use microservices?
2. What is k3s? How does it differ from Kubernetes? *(Lightweight, certified Kubernetes distribution in a single binary.)*
3. Pod vs Deployment vs Service?
4. What is Ingress? What is an ingress controller? *(Ingress is the routing rules; the controller applies them. k3s ships with Traefik.)*
5. What is OpenFeign? *(A declarative HTTP client: you write an interface and it makes the call. It is **synchronous** by default.)*
6. What happens if the external API is slow or down? *(Timeouts, retries, circuit breaker.)*
7. What is Kafka? Explain topic, partition, offset and consumer group.
8. How is ordering guaranteed? *(Only within a partition.)*
9. What if a consumer processes a message twice? *(Make it idempotent.)*
10. When would you use Kafka instead of a REST call?

## 12. Likely practical tasks

- Build a searchable, paginated list from an API, with loading and error states.
- Build a form with validation.
- Write `debounce`, flatten an array, group objects by a key.
- SQL: second-highest salary; users with no orders.
- Design a payment or login-with-OTP flow on a whiteboard.

## Questions to ask them

- What would I own in the first three months?
- What is the split between frontend and backend work?
- How do you do code review, testing and releases?
- Is there room to work on backend microservices?
