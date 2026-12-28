@AGENTS.md

## Accessi e ruoli (deciso dal proprietario, dicembre 2026)

- **admin** vede e fa tutto; **operatore** gestisce solo gli ordini, senza fatturato, prezzi e catalogo.
- Credenziali solo da variabili d'ambiente (`ADMIN_PASSWORD`, `ADMIN_SECRET`, facoltativa `OPERATORE_PASSWORD`):
  senza, l'area riservata resta chiusa. Mai valori di riserva nel codice.
- L'admin entra con password e codice a 6 cifre del telefono (`ADMIN_TOTP`, stesso valore in tutte le app Franchina,
  `src/lib/codice.ts`). Senza la variabile basta la password. L'operatore entra senza codice. La sessione dura 7 giorni.
- Il ruolo si controlla in ogni pagina e API con `src/lib/admin-guard.ts`, non solo nel proxy.
