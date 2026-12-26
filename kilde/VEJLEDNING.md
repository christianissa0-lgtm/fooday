# Sådan kommer Fooday i luften

Brug en computer. Navnene på knapperne kan være lidt anderledes hos Supabase og Cloudflare.

## 1. Databasen (Supabase)
1. Opret en konto på supabase.com, og lav et nyt projekt. Vælg en region i EU, fx Frankfurt.
2. Gem databasens adgangskode et sikkert sted. Send den ikke til nogen.
3. Gå til Authentication, og find indstillingerne for Email. Slå "Confirm email" fra, og sæt mindste længde på adgangskoder til 8.
4. Åbn SQL Editor, indsæt hele `supabase/opsaetning.sql`, og tryk Run.
5. Nederst står "Din startkode". Skriv den ned. Den virker én gang og i 7 dage. Kør filen igen, hvis den udløber.

## 2. Nøglen
1. Find projektets adresse (https://....supabase.co) og den offentlige nøgle, "publishable key" (sb_publishable_...), under API Keys.
2. Skriv dem i `public/konfig.js` sammen med dit navn og en mailadresse, familierne kan skrive til.
3. Den hemmelige nøgle (secret eller service_role) må aldrig bruges her eller sendes til nogen.

## 3. Hjemmesiden (Cloudflare)
1. Opret en konto på cloudflare.com.
2. Vælg at uploade en færdig mappe (Direct Upload), og træk mappen `public` ind.
3. Du får en adresse. Dit eget domæne kan kobles på senere.

## 4. Dig først
1. Åbn adressen, tryk "Jeg har en kode", og brug startkoden, når du opretter dig. Så er du administrator. Har du allerede oprettet dig, så log ind og åbn adressen med `#kode-` og startkoden bagefter.
2. Gå til Indstillinger (tandhjulet), rul ned til "Jeres login", og tryk Administration.
3. Tryk "Kopiér linket", og send det til familierne. Alle med linket kan selv oprette sig.
4. Vil du styre, hvem der er med, så tryk "Luk for nye familier". Så skal nye have en personlig invitation.

## 5. Lad folk selv få en ny adgangskode
Uden dette trin skal de skrive til dig, og så laver du en kode på administrationssiden.
1. Opret en konto hos en mailtjeneste, der kan bruges med SMTP. De fleste kræver, at du har dit eget domæne.
2. I Supabase: Authentication, SMTP Settings (Custom SMTP). Sæt tjenestens oplysninger ind der, ikke i `konfig.js`.
3. Under URL Configuration skal Site URL og Redirect URLs være adressen på Fooday.
4. Skriv `mail:true` i `public/konfig.js`, og upload mappen igen. Prøv "Glemt adgangskode" med din egen mail.

## Godt at vide
- Supabase sætter gratis projekter på pause efter cirka en uge med for lidt brug. Du får en mail først og kan starte projektet igen.
- Slet ikke projektet i Supabase. Så forsvinder alle familiers data.
- Ny udgave af appen: upload mappen `public` igen. Familiernes data røres ikke.

## For den, der koder
Filerne i roden er det, der ligger i mappen `public/` under udvikling. `byg.sh <app-mappe>` lægger login på en ny udgave af appen. `test/start.sh <mappe med pr/ og au/>`, `node test/server.js` og derefter `test/api.js` eller `test/ui.js` (hver med frisk database) tester det hele.
