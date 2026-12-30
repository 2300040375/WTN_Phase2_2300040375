# WTN Full Stack Lab Practice Exercises

This workspace contains practical source code and documentation for the Wipro TalentNext backend, React, TypeScript, and Angular exercises.

## Structure

- `Day-01-Spring-REST` - Spring REST API with JPA, validation and CRUD
- `student-react-app` - React components, routing, state and API integration
- `student-angular-app` - Angular exercise-style TypeScript CRUD interface
- `Day-24-TypeScript` - TypeScript types and utility exercises

## Main backend

The Spring Boot application is in `Day-01-Spring-REST`.

```bash
cd Day-01-Spring-REST
./mvnw spring-boot:run
```

On Windows, if Maven is installed:

```powershell
cd Day-01-Spring-REST
mvn spring-boot:run
```

Default runtime:
- REST API: `http://localhost:8080`
- Swagger UI: `http://localhost:8080/swagger-ui.html`
- H2 console: `http://localhost:8080/h2-console`

For MySQL, change `application.properties` or activate the `mysql` profile.
