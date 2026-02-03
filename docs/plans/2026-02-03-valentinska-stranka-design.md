# Dizajn: Valentínska Stránka pre Ľudku

## Prehľad

Romantická a playful web stránka kde sa pýtam Ľudku (Ľudmila, prezývka "Popík") či bude so mnou na Valentína. Stránka kombinuje elegantnú romantiku s cute prvkami a playful interakciami, vrátane skrytých dirty jokes a easter eggs.

## Tech Stack

- **Next.js 14+** (App Router)
- **Tailwind CSS** pre styling
- **Framer Motion** pre animácie
- **TypeScript**

## Farebná Paleta

- **Tmavo červená** (#8B0000)
- **Jasná červená** (#FF0000, #DC143C)
- **Ružová** (#FF69B4, #FFC0CB)
- **Tmavo ružová** (#C71585)
- **Zlatá** (#FFD700, #DAA520)
- **Čierna** (#000000)

## Štruktúra Projektu

```
valentin/
├── app/
│   ├── page.tsx          # Hlavná stránka
│   ├── layout.tsx        # Layout s fontami a meta tags
│   └── globals.css       # Tailwind + custom styles
├── components/
│   ├── Hero.tsx          # Úvodná sekcia
│   ├── PlayfulButtons.tsx # Áno/Nie tlačidlá s interakciou
│   ├── MessageSequence.tsx # Séria romantických správ
│   └── Finale.tsx        # Finálna správa + outfit request
└── public/
    └── assets/           # SVG srdcia, confetti
```

## User Flow

1. **Úvodná obrazovka** - Otázka "Budeš so mnou na Valentína?"
2. **Playful tlačidlá** - "Áno" a "Nie" (ktoré sa vyhýba)
3. **Séria správ** - 5 romantických obrazoviek
4. **Finále** - Romantická správa + playful outfit request
5. **Thank you screen** - Záverečná obrazovka

## Detailný Dizajn

### 1. Úvodná Obrazovka (Hero)

**Vizuál:**
- Fullscreen
- Gradient pozadie: tmavo červená → čierna
- Animované floating srdcia (jemné, elegantné, zlaté obrysy)
- Všetko centrované vertikálne aj horizontálne

**Obsah:**
```
Ľudka...
(veľký nadpis, zlatá farba, elegantný serif font)

Mám pre teba otázku...
(menší text, ružová)

┌─────────────────────────────┐
│  Budeš so mnou na Valentína? 💕  │
└─────────────────────────────┘
(animované srdce pulzuje okolo boxu)
```

**Easter Egg #1:**
- Double-click na srdce v nadpise → zobrazí tooltip "Niekto tu nemá na výber... 😏"

### 2. Playful Tlačidlá

**Tlačidlo "ÁNO":**
- Veľké (min. 200px široké)
- Červené pozadie (#DC143C)
- Zlatý border (2px)
- Text: "ÁNO! 💖" (biely, bold)
- **Hover:** Zväčší sa o 10%, pulzuje, zlaté iskry (particle efekt)
- **Click:** Confetti explózia (červené a ružové srdcia)

**Tlačidlo "NIE":**
- Menšie (150px široké)
- Tmavo ružové (#C71585)
- Text: "Nie 😢"
- **Magická interakcia:**
  1. Keď kurzor/prst sa priblíži na 50px → tlačidlo skočí na náhodné miesto
  2. Po 3-4 pokusoch → zmenší sa o 30% a text: "Toto tlačidlo je pokazené... 🤔"
  3. Po ďalších 2-3 pokusoch → zmizne úplne (fade out)
  4. Zostane len tlačidlo "ÁNO"
- **Mobilná verzia:** Na touch sa tlačidlo presunie pred dotykom

**Layout:**
- Tlačidlá v jednom riadku (flex)
- "ÁNO" vľavo, "NIE" vpravo
- 40px medzera medzi nimi
- Mobil: stack vertikálne ak je potrebné

### 3. Séria Správ (Message Sequence)

Po kliknutí na "ÁNO" → confetti → fade do série 5 obrazoviek.

**Každá obrazovka:**
- Fade-in animácia (0.5s)
- Zobrazí sa 3-4 sekundy
- Fade-out do ďalšej (0.5s)
- Alebo klik/tap pre skip do ďalšej
- Progress dots na spodku (5 bodiek, aktuálna zlatá)

**Obrazovka 1:**
```
Vedel som to! 💕
```
- Veľké červené srdce pulzuje (150px)
- **Hover na srdce:** Tooltip "Bolo to ľahké rozhodnutie, však? 😏"

**Obrazovka 2:**
```
Popík, ty pre mňa znamenáš všetko...
```
- Typewriter efekt (text sa píše písmeno po písmene)
- Jemná animácia hviezd v pozadí (zlaté)

**Obrazovka 3:**
```
Si tá najkrajšia, najmilšia
a naj-cute osoba na svete 🌹
```
- Ruže (SVG) animovane rastú z okrajov obrazovky
- **Easter Egg #2:** Triple-click na "naj-cute" → text sa zmení na "...a naj-cute a naj-sexi 🔥" (zmení sa farba na červenú)

**Obrazovka 4:**
```
Nemôžem sa dočkať nášho Valentína ❤️
```
- Gradient background prechádza z červenej do tmavo ružovej (animated)
- Veľké animované bicie srdce v strede

**Obrazovka 5:**
```
A ešte jedna maličkosť...
```
- Mysterious vibe
- Tmavšie pozadie
- Malý smiley: 😏
- Fade do finále

### 4. Finále - Romantická Správa + Outfit Request

**Pozadie:** Čierna s jemnými zlatými iskrami

**Layout:** Dve sekcie, separator medzi nimi

#### Horná Sekcia - Romantická

```
Ľudka, si môj svet 🌍✨

Každý deň s tebou je dar.
Tvoj smiech, tvoje oči, tvoja dôvera...
To všetko ma robí tým najšťastnejším.

Tento Valentín bude náš. 💕
```

- Zlatý elegantný serif font
- Centrovane
- Animované jemné iskry okolo textu (particle efekt)
- Jemné pulzujúce srdce v pozadí (veľké, transparent)

#### Separator

- Zlatá horizontálna čiara
- Malé srdce v strede čiary

#### Dolná Sekcia - Playful/Dominant

```
Aha, a ešte niečo... 😏

Vyberám ti outfit na náš deň.
Žiadne diskusie, dnes rozhodujem ja. 👗

Chcem aby si mala na sebe to oblečenie,
čo začína ako tričko a končí ako sukňa...
Áno, tie ŠATY, na ktoré som si
neuvedel spomenúť. 😅🔥

Deal? (Hint: nemáš na výber 😘)
```

- Playful font (sans-serif)
- Ružová farba na hlavný text
- **"ŠATY"** - bold, červená, väčší font
- **Easter Egg #3:** Hover na "Deal?" → text zmení na "Dobre že sa pýtam... 😈"

#### Tlačidlo

```
[ Bude po tvojom 💋 ]
```
- Veľké, červené s zlatým borderom
- Hover: pulzuje, zlaté iskry
- Click → Thank you screen

### 5. Thank You Screen

```
💕 Teším sa na náš Valentín 💕

(s tebou, v tých šatách 😏)
```

- Jednoduché
- Konfetti padá z vrchu (loop)
- Ružové pozadie
- Možnosť reštartu: malé tlačidlo "↻ Ešte raz"

## Easter Eggs Zoznam

1. **Double-click na srdce v Hero** → "Niekto tu nemá na výber... 😏"
2. **Triple-click na "naj-cute"** → pridá "a naj-sexi 🔥"
3. **Hover na "Deal?"** → "Dobre že sa pýtam... 😈"
4. **(Bonus) Konami kód** → Skryté správa: "Vedela som že si pervert 😘🔥" (na Thank you screen)

## Animácie

### Framer Motion Variants

**fadeIn:** opacity 0 → 1, duration 0.5s
**fadeOut:** opacity 1 → 0, duration 0.5s
**pulse:** scale 1 → 1.1 → 1, repeat infinite
**float:** translateY 0 → -10 → 0, repeat infinite, stagger
**confetti:** random x/y positions, rotation, opacity fade out

### Particle Effects

- **Srdcia floating:** 15-20 malých sŕdc, random pozície, float animácia
- **Iskry/stars:** malé zlaté bodky, fade in/out
- **Confetti:** 50+ farebných sŕdc, padajú a rotujú

## Responsive Design

**Desktop (>768px):**
- Fullscreen sekcie
- Veľké fonty (48px+ pre nadpisy)
- Animations full power

**Mobile (<768px):**
- Stack vertikálne
- Menšie fonty (32px+ pre nadpisy)
- Tlačidlá full width
- Touch friendly (väčšie hit areas)
- Redukované particles (performance)

## Fonts

- **Serif (romantické):** Playfair Display alebo Cormorant Garamond
- **Sans-serif (playful):** Poppins alebo Montserrat

Import z Google Fonts.

## Performance

- Lazy load components (sekcie ktoré nie sú viditeľné)
- Optimize SVG srdcia
- Reduce particles na mobile
- Next.js image optimization (ak budú obrázky)

## SEO & Meta

```html
<title>Valentín 💕</title>
<meta name="description" content="Špeciálna správa pre Ľudku" />
<meta property="og:title" content="Budeš so mnou na Valentína?" />
```

## Notes

- Všetky texty sú v slovenčine
- Humor je playful a flirty, ale nie vulgárny
- Easter eggs sú jemné намеки pre nich dvoch
- Mobilná verzia musí byť rovnako smooth ako desktop
- Dark mode nie je potrebný (farby sú fixed)
