# WTN Phase 2 — Capstone and Lab Exercises

This repository keeps the capstone website and hands-on lab source in separate folders.

## Open the live website

After GitHub Pages is enabled and the `Deploy GitHub Pages` workflow completes:

**[Open EstateFlow Property Management](https://2300040375.github.io/WTN_Phase2_2300040375/)**

The GitHub repository URL (`https://github.com/2300040375/WTN_Phase2_2300040375`) displays the source and project folders. The public website uses the GitHub Pages URL above.

- [Capstone source folder](https://github.com/2300040375/WTN_Phase2_2300040375/tree/main/CapstoneProject)
- [Lab exercise source folder](https://github.com/2300040375/WTN_Phase2_2300040375/tree/main/Lab_Practice_Exercises)

The website is a self-contained HTML/CSS/JavaScript prototype. Admin, Owner, and Tenant views are switchable in the interface. Demo payments, statements, and maintenance changes are simulated and stored in the browser's local storage.

The repository root is also a GitHub Pages landing page with direct links to the capstone and lab source.

## Project layout

```text
CapstoneProject/
  index.html                    EstateFlow property management prototype

Lab_Practice_Exercises/
  Day-01-Spring-REST/            Spring Boot REST API and tests
  Day-24-TypeScript/             TypeScript fundamentals exercises
  student-react-app/             React student management exercise
  student-angular-app/           TypeScript student management exercise
```

## Run the lab exercises locally

### Spring REST API

Requires Java 17 and Maven:

```powershell
cd Lab_Practice_Exercises\Day-01-Spring-REST
mvn spring-boot:run
```

The API uses an in-memory H2 database by default and listens on `http://localhost:8080`.

### React student app

Requires Node.js:

```powershell
cd Lab_Practice_Exercises\student-react-app
npm install
npm run dev
```

### TypeScript student app

```powershell
cd Lab_Practice_Exercises\student-angular-app
npm install
npm run dev
```

### TypeScript fundamentals

See `Lab_Practice_Exercises/Day-24-TypeScript/README.md` and `src/student.ts`.

## Publish with GitHub Pages

The workflow in `.github/workflows/pages.yml` deploys the repository root on every push to `main`. In the repository's **Settings → Pages**, select **GitHub Actions** as the build and deployment source. The site is:

`https://2300040375.github.io/WTN_Phase2_2300040375/`

GitHub Pages hosts the static capstone and landing page. The Java API and lab source remain available in the repository; the API itself needs a separately hosted Java service to be accessible online.
