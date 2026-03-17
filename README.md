# Namn på applikation
- Applikationen heter NextPage och det är ett bibliotek som visar upp information från API.
- Syftet med applikationen är att bygga vidare på det i framtiden för att köpa böcker.

## Hur man kör
- För att starta applikationen, skriv in "npm run dev" i terminalen för att starta applikationen. VIKTIGT är att den körs med localhost:5173, annars blockeras API-kommunikationen på grund av CORS och information kan inte hämtas (blir problem om localhost:5174 körs). API är driftsatt på Azure så ingen lokal körning av API behövs.

- API körs genom att anropa end-point. tre st endpoints används för att hämta information:

(hämtning av samtliga böcker med titel, utgivningsår, namn på författare och namn på kategori)
https://app-sos100-booklibrary.azurewebsites.net/Book/with-details

(Hämtning av kategorier)
https://app-sos100-booklibrary.azurewebsites.net/category

(hämtning av författare)
https://app-sos100-booklibrary.azurewebsites.net/author/

## AI-användning
- Generativ AI har används minimalt för css. Mestadels för problemlösning när jag fastnat och för utbildning.
- AI har även använts till utlärning av svårare koder som sortering, sökfält och API-kommunikation. Annars har mest dokumentation och youtube använts som hjälpmedel.
- AI har varit hjälpsamt när något litet fel skett och extra ögon behövdes.

## Annat
- Applikationen innehåller en genomtänkt design som lagts mycket tid på. 
- Komponenter återanvänds så mycket som möjligt.
- props, useState, inline-styling mm används där det anses nödvändigt.
- Filer är fördelade i mappar för enklare hantering.
- Router används för startsida som http://localhost:5173/Library
    - finns flera buttons och länkar som leder till denna adress. Bland annat "böcker" i navigations-baren.
- ReactJS är fortfarande nytt för mig, så det finns skavanker.