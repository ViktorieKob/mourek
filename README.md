# Mourek

Česká plošinovka s kocourem a hádankami. Hra běží přímo v prohlížeči, nic se nesestavuje.

- `index.html` a soubory `.js`: hra
- `nastaveni.js`: adresa a veřejný klíč projektu Supabase pro účty hráčů (prázdné = hra bez přihlašování)
- `ucet.js`: přihlášení a ukládání postupu
- `supabase/ucty.sql`, `supabase/02_faceid.sql`: tabulky a funkce databáze
- `supabase/functions/klic`: ověření Face ID nebo otisku
