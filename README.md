# PokéAPI Explorer

Aplicație web modulară (`index.html`, `style.css`, `script.js`) realizată pentru **Tema 2 – Informatică Aplicată (InA)**, care preia date live despre Pokémoni din **PokéAPI**.

## Funcționalități

- Căutare Pokémon după **nume** sau **ID** (`1–1025`), inclusiv cu tasta `Enter`.
- Buton **Aleatoriu** cu conversie sigură a ID-ului numeric la șir de caractere (`String(interogare ?? '').trim().toLowerCase()`).
- Cereri asincrone prin `fetch()` cu `async/await`, `encodeURIComponent`, verificare `if (!response.ok)` și tratare `try/catch/finally`.
- Mesaje vizuale de **Loading** și **Eroare** (diferențiate între eroare HTTP/404 și eroare de rețea *Offline* / `TypeError`), cu dezactivarea și reactivarea butoanelor în `finally`.
- Afișarea imaginii oficiale cu fallback în lanț (`official-artwork` → `home` → `sprites.front_default` → SVG).
- Badge-uri pentru tipuri și tabel cu 5 coloane: **ID**, **Înălțime** (`m`), **Greutate** (`kg`), **Experiență de bază** și **Tip(uri)**.
- Log-uri structurate în consola browserului (`F12`): pornire cerere + URL, obiectul JSON primit și `console.error()` la erori.

## Structura proiectului

```text
ina-tema2--api-Mihail-Dadim/
├── index.html   # Structura semantică a paginii și legăturile CSS/JS
├── style.css    # Stiluri responsive, variabile CSS, hover, Loading/Eroare
├── script.js    # Logica fetch(), populare DOM și gestionare erori
└── README.md    # Documentația proiectului
```

## Rulare locală

1. Clonează repository-ul:
   ```bash
   git clone [https://github.com/mihaildadim-usv/ina-tema2--api-Mihail-Dadim.git](https://github.com/mihaildadim-usv/ina-tema2--api-Mihail-Dadim.git)
   ```
2. Intră în folder și treci pe ramura de lucru:
   ```bash
   cd ina-tema2--api-Mihail-Dadim
   git checkout Exersare
   ```
3. Deschide `index.html` în browser și apasă `F12` → `Console` pentru a urmări log-urile și răspunsurile JSON.

## Endpoint utilizat

- `GET https://pokeapi.co/api/v2/pokemon/{nume|id}`

## Autor și API integrat

**Student:** Dadîm Mihail (FIESC – USV, Calculatoare DUAL, grupa C Dual 3111Da)
**Disciplina:** Informatică Aplicată (InA) – Tema 2
**API integrat:** [PokéAPI](https://pokeapi.co/) (`https://pokeapi.co/api/v2/pokemon/{nume|id}`)
**Repository:** `https://github.com/mihaildadim-usv/ina-tema2--api-Mihail-Dadim`
