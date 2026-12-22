// ============================================================
// PokéAPI Explorer - script.js
// ============================================================

console.log('[PokéAPI Explorer] Script încărcat cu succes.');

// ---------- Referințe DOM ----------
const inputCautare   = document.getElementById('input-cautare');
const butonCauta     = document.getElementById('buton-cauta');
const butonAleatoriu = document.getElementById('buton-aleatoriu');
const zonaMesaje     = document.getElementById('zona-mesaje');
const imaginePokemon = document.getElementById('pokemon-img');
const numePokemon    = document.getElementById('nume-pokemon');
const badgeTipuri    = document.getElementById('badge-tipuri');
const corpTabel      = document.getElementById('corp-tabel');

// ---------- Constante ----------
const API_BASE = 'https://pokeapi.co/api/v2/pokemon/';
const MAX_ID   = 1025; // numărul maxim de Pokémon în PokéAPI (Gen 1–9)
const SVG_FALLBACK =
    'data:image/svg+xml;utf8,' +
    encodeURIComponent(
        `<svg xmlns="http://www.w3.org/2000/svg" width="300" height="300" viewBox="0 0 300 300">
            <rect width="300" height="300" fill="#f0f0f0" rx="20"/>
            <text x="150" y="160" font-family="Arial" font-size="20" fill="#666" text-anchor="middle">Imagine indisponibilă</text>
        </svg>`
    );

// ---------- Funcții helper pentru UI ----------
function setMesaj(text, tip = '') {
    zonaMesaje.className = 'mesaje' + (tip ? ' ' + tip : '');
    zonaMesaje.textContent = text;
}

function clearMesaj() {
    zonaMesaje.className = 'mesaje';
    zonaMesaje.textContent = '';
}

function seteazaLoading() {
    setMesaj('Se încarcă datele Pokémon-ului...', 'loading');
    corpTabel.innerHTML = `
        <tr>
            <td>—</td>
            <td>—</td>
            <td>—</td>
            <td>—</td>
            <td>—</td>
        </tr>`;
    numePokemon.textContent = '—';
    badgeTipuri.innerHTML = '';
}

function seteazaEroare(mesaj) {
    setMesaj(mesaj, 'eroare');
}

// ---------- Populare DOM ----------
function populeazaDOM(pokemon) {
    // Nume
    numePokemon.textContent = pokemon.name;

    // Imagine oficială cu fallback pe sprites.front_default
    const imagineOficiala =
        pokemon.sprites?.other?.['official-artwork']?.front_default ||
        pokemon.sprites?.other?.home?.front_default;

    const frontDefault = pokemon.sprites?.front_default || '';

    // Fallback în lanț: official-artwork -> front_default -> SVG
    imaginePokemon.alt = `Imagine oficială pentru ${pokemon.name}`;
    imaginePokemon.onerror = function () {
        // Dacă oficiala pică, încercăm front_default
        if (imaginePokemon.src !== frontDefault && frontDefault) {
            imaginePokemon.src = frontDefault;
        } else {
            // Dacă și front_default pică (sau nu există), punem SVG
            imaginePokemon.onerror = null;
            imaginePokemon.src = SVG_FALLBACK;
        }
    };
    imaginePokemon.src = imagineOficiala || frontDefault || SVG_FALLBACK;

    // Badge-uri pentru tipuri
    badgeTipuri.innerHTML = '';
    const tipuri = pokemon.types?.map(t => t.type.name) || [];
    tipuri.forEach(tip => {
        const span = document.createElement('span');
        span.className = 'badge-tip';
        span.textContent = tip;
        badgeTipuri.appendChild(span);
    });

    // Tabel detalii
    const id        = pokemon.id ?? '—';
    const inaltime  = pokemon.height != null ? (pokemon.height / 10).toFixed(1) + ' m' : '—';
    const greutate  = pokemon.weight != null ? (pokemon.weight / 10).toFixed(1) + ' kg' : '—';
    const experienta = pokemon.base_experience ?? '—';
    const tipuriText = tipuri.length ? tipuri.join(', ') : '—';

    corpTabel.innerHTML = `
        <tr>
            <td>${id}</td>
            <td>${inaltime}</td>
            <td>${greutate}</td>
            <td>${experienta}</td>
            <td>${tipuriText}</td>
        </tr>`;
}

// ---------- Funcția principală async ----------
async function cautaPokemon(interogare) {
    // 1. Conversie sigură la string ÎNAINTE de orice operație pe string
    const query = String(interogare ?? '').trim().toLowerCase();

    if (!query) {
        seteazaEroare('Introdu un nume sau un ID de Pokémon.');
        console.error('[PokéAPI Explorer] Eroare: interogare goală.');
        return;
    }

    const url = `${API_BASE}${encodeURIComponent(query)}`;
    console.log('[PokéAPI Explorer] Pornire cerere către:', url);

    seteazaLoading();

    // 2. Dezactivăm butoanele pe durata fetch-ului
    butonCauta.disabled = true;
    butonAleatoriu.disabled = true;

    try {
        const response = await fetch(url);

        if (!response.ok) {
            throw new Error(`HTTP ${response.status} – Pokémon negăsit`);
        }

        const pokemon = await response.json();
        console.log('[PokéAPI Explorer] Date primite cu succes:', pokemon);
        populeazaDOM(pokemon);
        clearMesaj();
    } catch (eroare) {
        // 3. Log detaliat + mesaj prietenos separat pentru Offline vs. 404
        console.error('[PokéAPI Explorer] Eroare la preluare:', eroare);
        if (eroare instanceof TypeError) {
            seteazaEroare('Eroare de rețea. Verifică conexiunea la internet și încearcă din nou.');
        } else {
            seteazaEroare(`Nu am putut găsi Pokémon-ul „${query}”. Verifică numele sau ID-ul.`);
        }
    } finally {
        // 4. Reactivăm butoanele indiferent de rezultat (succes, 404, offline etc.)
        butonCauta.disabled = false;
        butonAleatoriu.disabled = false;
    }
}

// ---------- Evenimente ----------
butonCauta.addEventListener('click', () => {
    cautaPokemon(inputCautare.value);
});

inputCautare.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
        cautaPokemon(inputCautare.value);
    }
});

butonAleatoriu.addEventListener('click', () => {
    const idAleatoriu = Math.floor(Math.random() * MAX_ID) + 1;
    console.log(`[PokéAPI Explorer] Aleatoriu: ID ${idAleatoriu}`);
    inputCautare.value = idAleatoriu;
    // idAleatoriu este number – acum e ok, funcția face String(...)
    cautaPokemon(idAleatoriu);
});