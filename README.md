# Layerly

E-commerce platform for 3D-printable designs: designers publish and sell their models, customers browse, buy and download them.

**Live demo:** https://layerly-capston-project-tonyf.netlify.app
> Backend on Render and database on Neon (free plans): the first load can take up to 2 minutes while the server wakes up.

### Demo accounts
| Role | Email | Password |
|---|---|---|
| Customer | `marco@layerly.com` | `password123` |
| Designer | `giulia@layerly.com` | `password123` |

The checkout is a demo: no real payment is made. Use the test card shown on the payment page.

## Features
- Browse the catalog and the designers' public pages
- Cart available to guests; checkout requires login and brings you back to payment after login or registration
- Order history for the logged customer
- Designers upload designs with photos (stored on Cloudinary)
- JWT authentication with role-based access (customer / designer)
- Validation on both frontend and backend, with error messages under the right field

## Tech stack
- **Frontend:** React, TypeScript, Redux Toolkit (with redux-persist), React Router, React-Bootstrap, Sass, react-hook-form + zod
- **Backend:** Java 25, Spring Boot 4, Spring Security + JWT, Spring Data JPA (Hibernate), Flyway, Bean Validation
- **Database:** PostgreSQL (Neon)
- **Media:** Cloudinary
- **Deploy:** Netlify (frontend), Render with Docker (backend)

## What I improved after the capstone
The capstone was delivered to EPICODE as [v1.0-capstone](https://github.com/tonyformisano2000-ux/CAPSTONE_PROJECT____LAYERLY____/tree/v1.0-capstone). After feedback from a colleague, I tested the whole site on desktop and mobile, opened one GitHub issue per problem, classified them (blocking, visible, later) and fixed the blocking ones through branches, pull requests and conventional commits. This phase was developed with AI assistance.

**Security**
- Orders: any logged user could read other users' orders by changing the id in the URL (IDOR). Replaced by `GET /orders/me`, with the user taken from the verified token (#5)
- Users: public endpoints returned every user's email. Now they return only public designer data (#6)

**Bugs**
- Guest checkout froze the app: now it redirects to login and keeps the cart (#1)
- The cart survived logout and moved between accounts (#2)
- The store was used before redux-persist restored it (#9)
- Orders could be created with an empty cart (#4)
- Unclear validation on login and registration (#16)
- Placeholder texts and wrong hints in footer and payment form (#10)
- Homepage cards were not clickable (#14)

**Unfinished features hidden instead of shown broken:** search bar (#11), Library page (#12), placeholder ratings (#13), profile editing (#15).

The full list and the working method are in [`docs/SPRINT_PLAN.md`](docs/SPRINT_PLAN.md) (in Italian).

## Planned improvements
- Comments and real ratings on designs
- Working search with filters (tags, designers, title)
- Profile editing (`PUT /users/me`)
- Library with purchases and a saved/wishlist feature
- Purchase history with titles and thumbnails
- Admin panel to manage the homepage hero
- Email verification at registration
- Restyling and mobile improvements

## Run locally
**Backend** (`Backend/`): create an `env.properties` file (it is git-ignored) with these keys, then run `./mvnw spring-boot:run`:
```
DB_URL, DB_USERNAME, DB_PASSWORD
TOKEN_PW, EXPIRATION
CLOUD_NAME, API_KEY, API_SECRET
CORS_ALLOWED_ORIGINS   (optional, default http://localhost:5173)
SERVER_PORT            (optional, default 3220)
```
Flyway creates the schema on first start, and a seeder adds demo data when the database is empty.

**Frontend** (`Frontend/`): `npm install`, then `npm run dev`. Set `VITE_API_URL` if the backend is not on `http://localhost:3220`.
