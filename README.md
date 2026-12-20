# Molek — korepetytor chemii

Responsywna aplikacja demonstracyjna do nauki chemii rozszerzonej. Działa bez instalowania pakietów:

```bash
python3 -m http.server 4173
```

Otwórz `http://localhost:4173`.

## Co działa

- przykładowy czat z odpowiedziami dotyczącymi pH, stechiometrii, roztworów i redoks;
- gotowe pytania, tematy i krótkie zadanie do powtórki;
- wybór zdjęcia z podglądem i limitem 8 MB;
- układ dopasowujący się do telefonu i komputera.

## Ograniczenia wersji demonstracyjnej

Odpowiedzi są generowane lokalnie na podstawie prostych reguł — aplikacja nie łączy się jeszcze z modelem AI. Zdjęcie można załączyć, ale jego treść nie jest automatycznie rozpoznawana. Do pełnego korepetytora potrzebny jest backend integrujący model językowy i OCR; klucze API należy przechowywać wyłącznie po stronie serwera.
