# Film Review Application 🎬

Egy full-stack webalkalmazás, amely filmek és a hozzájuk tartozó felhasználói értékelések (review-k) kezelésére szolgál.

## Technológiák
*   **Backend:** Java 25, Spring Boot 4, Spring Data JPA, Spring Security (HTTP Basic), H2 adatbázis
*   **Frontend:** Angular 22, Bootstrap 5, TypeScript
*   **Egyéb:** Maven, JavaFaker (tesztadatok generálásához)

## Fő funkciók
*   **Filmek kezelése:** Teljes CRUD (létrehozás, listázás, szerkesztés, törlés).
*   **Értékelések kezelése:** Felhasználói vélemények és 1-10-es pontszámok hozzáadása filmekhez.
*   **Keresés és rendezés:** Filmek keresése cím vagy műfaj alapján, rendezés cím, játékidő és átlagértékelés szerint.
*   **Dinamikus átlag:** A filmek mellett megjelenő átlagértékelés (színkódolva: zöld/sárga/piros).
*   **Statisztikák (Dashboard):** Interaktív műfajstatisztikák (kördiagramok, oszlopdiagramok) a legjobb filmek és a kategóriák összehasonlításához.
*   **Autentikáció:** A végpontok Spring Security-val védettek (HTTP Basic).

## Futtatás
Mivel a frontend be van buildelve a backend `static` mappájába, a projekt egyetlen folyamatként futtatható:

1. Klónozd a repót.
2. Lépj be a backend mappába: `cd backend/FilmReviewApp`
3. Indítsd el a Spring Bootot (szükség esetén állítsd be az `ADMIN_PASSWORD` környezeti változót):
   ```bash
   ./mvnw spring-boot:run