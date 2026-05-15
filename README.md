# Online-Shop

E-Commerce-Plattform mit Spring Boot Backend, Angular Frontend und PostgreSQL.

## Features
- Benutzerregistrierung & Login (JWT, Rollen: Kunde, Admin)
- Produktliste (importierbar aus CSV)
- Warenkorb-Funktionalität
- Bestellprozess mit Stripe-Zahlung
- Rabattsystem: Geburtstagsrabatt (10%), Rabattcodes (vom Admin erstellbar)
- Admin-Dashboard zur Produkt- und Bestellverwaltung

## Technologien
- **Backend:** Java 17, Spring Boot 3.2, Spring Data JPA, Spring Security, JWT, Stripe API
- **Frontend:** Angular 17, RxJS, Bootstrap/CSS (responsiv)
- **Datenbank:** PostgreSQL
- **Deployment:** Docker, (optional: Cloud)

## Lokale Entwicklung
1. Starte PostgreSQL mit Docker:  
   `docker run --name shop-db -e POSTGRES_DB=onlineshop -e POSTGRES_USER=admin -e POSTGRES_PASSWORD=secret -p 5432:5432 -d postgres:15`
2. Backend starten: `cd backend && ./mvnw spring-boot:run`
3. Frontend starten: `cd frontend && ng serve`

## API-Dokumentation
Nach Backend-Start: http://localhost:8080/swagger-ui.html
