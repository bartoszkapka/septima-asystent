# Septima — Asystent Rozgrywki

Interaktywny asystent do gry planszowej Septima (Robin Hegedűs / Portal Games / Mindclash Games). Prowadzi graczy przez setup, fazy księżyca, procesy i punktację końcową. Obsługuje warianty Podstawowy, Pełny, Solo oraz dodatek Zmiennokształtność i Omeny.

## Uruchomienie lokalne

Wymagany Node.js 18+.

```bash
npm install
npm run dev
```

Otwórz http://localhost:5173

## Hostowanie publiczne

### Opcja 1 — Vercel (polecane, ~5 minut)

1. Załóż darmowe konto na https://vercel.com (możesz przez GitHub)
2. Wrzuć ten folder na GitHub jako nowe repo:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   # Stwórz repo na github.com, potem:
   git remote add origin https://github.com/TWOJA-NAZWA/septima-asystent.git
   git push -u origin main
   ```
3. Na Vercel: **Add New → Project → Import** i wybierz repo.
4. Vercel wykryje Vite automatycznie. Kliknij **Deploy**.
5. Po ~1 minucie dostaniesz publiczny URL typu `septima-asystent.vercel.app`.

Każdy `git push` automatycznie zaktualizuje stronę.

### Opcja 2 — Netlify

1. Konto na https://netlify.com
2. Zbuduj lokalnie: `npm run build` (wynik w folderze `dist/`)
3. Przeciągnij folder `dist/` na stronę Netlify (drag & drop) — gotowe.
4. Albo połącz repo GitHub jak w Vercel — ustawienia: build `npm run build`, publish directory `dist`.

### Opcja 3 — GitHub Pages

1. W `vite.config.js` dodaj `base: "/nazwa-repo/"`:
   ```js
   export default defineConfig({
     plugins: [react()],
     base: "/septima-asystent/",
   });
   ```
2. Zbuduj: `npm run build`
3. Wrzuć zawartość `dist/` na branch `gh-pages`:
   ```bash
   npm i -D gh-pages
   # W package.json dodaj do scripts:
   # "deploy": "gh-pages -d dist"
   npm run deploy
   ```
4. W ustawieniach repo GitHub → Pages → branch `gh-pages`.

## Uwagi

- **Stan gry** zapisuje się w `localStorage` przeglądarki. Zmiana urządzenia = utrata postępu.
- **PWA offline?** Aplikacja działa po pierwszym załadowaniu (React) ale nie jest jeszcze opakowana jako PWA. Jeśli chcesz — dodaj `vite-plugin-pwa`.
- **Prywatność:** żadne dane nie są wysyłane na serwer; wszystko zostaje w przeglądarce.

## Licencja

Kod asystenta — użyj wedle uznania. Septima, ilustracje i zasady gry są własnością Portal Games / Mindclash Games — ta aplikacja jest nieoficjalnym narzędziem fanowskim.
