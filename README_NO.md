# Nikos & Co Regnskapsbyrå Nettside

## Oversikt
En enkel, profesjonell nettside for et regnskapsbyrå i Souda, Kreta med tre språk (Engelsk, Gresk, Norsk).

## Funksjoner
- **Tre sider:**
  - Landingsside med Souda-havnen bilde og velkomsttekst
  - Tjenester-side med priser (ekskl. MVA)
  - Kontakt-side med team og kontaktskjema
- **Tre språk:** Engelsk (standard), Gresk, Norsk
- **Flagg-basert språkbytte:** 🇬🇧 🇬🇷 🇳🇴
- **Responsivt design:** Fungerer på mobil, nettbrett og desktop

## Teknisk Stack
- **Framework:** Next.js 16 (App Router)
- **Språk:** TypeScript
- **Styling:** Tailwind CSS
- **Distribuering:** Vercel (anbefalt)

## Installasjon og Kjøring Lokalt

### Forutsetninger
- Node.js 18+ installert
- npm eller yarn

### Steg-for-steg
1. Pakk ut prosjektet:
   ```bash
   tar -xzf nikos-accounting.tar.gz
   cd nikos-accounting
   ```

2. Installer avhengigheter:
   ```bash
   npm install
   ```

3. Kjør utviklingsserver:
   ```bash
   npm run dev
   ```

4. Åpne nettleseren på: `http://localhost:3000`

## Prosjektstruktur
```
nikos-accounting/
├── app/
│   ├── layout.tsx          # Hovedlayout med språkprovider og navigasjon
│   ├── page.tsx            # Hjemmeside (landingsside)
│   ├── services/
│   │   └── page.tsx        # Tjenester-side
│   └── contact/
│       └── page.tsx        # Kontakt-side med team og skjema
├── components/
│   ├── Navigation.tsx       # Navigasjonsmeny
│   └── LanguageToggle.tsx   # Språkbytte med flagg
├── lib/
│   ├── LanguageContext.tsx  # Språkkontekst
│   └── translations.ts      # Alle oversettelser (EN/EL/NO)
└── public/                  # Statiske filer
```

## Tilpasning av Innhold

### Endre Oversettelser
Rediger filen `lib/translations.ts` for å endre tekst:

```typescript
export const translations = {
  en: { ... },  // Engelsk
  el: { ... },  // Gresk
  no: { ... },  // Norsk
};
```

### Endre Team-medlemmer
I `app/contact/page.tsx`, finn `team` arrayet:

```typescript
const team = [
  {
    name: 'Nikos Papadopoulos',
    role: 'Senior Accountant',
    image: 'URL_TIL_BILDE',
  },
  // Legg til flere medlemmer her
];
```

### Endre Tjenester og Priser
I `app/services/page.tsx`, finn `services` arrayet og oppdater prisene.

### Bytte Hovedbilde
I `app/page.tsx`, bytt ut URL-en i `backgroundImage`:

```typescript
style={{
  backgroundImage: "url('DIN_BILDE_URL')",
}}
```

## Distribuering til Vercel

### Metode 1: Via Vercel Dashboard
1. Gå til [vercel.com](https://vercel.com)
2. Klikk "Add New Project"
3. Last opp prosjektmappen eller koble til GitHub
4. Vercel oppdager automatisk Next.js og bygger prosjektet
5. Din side vil være live på en `.vercel.app` URL

### Metode 2: Via CLI
```bash
npm install -g vercel
cd nikos-accounting
vercel
```

### Tilpasset Domene
1. Gå til prosjektinnstillinger i Vercel
2. Klikk på "Domains"
3. Legg til ditt tilpassede domene
4. Oppdater DNS-innstillinger hos din domeneleverandør

## Vedlikehold

### Oppdatere Innhold
1. Gjør endringer lokalt
2. Test med `npm run dev`
3. Bygg prosjektet: `npm run build`
4. Distribuer oppdateringen til Vercel

### Sikkerhet
Prosjektet bruker Next.js 16 (latest) for beste sikkerhet.

## Kontaktskjema
Kontaktskjemaet er satt opp med grunnleggende validering. For å koble det til:
- **E-postleverandør:** Bruk en tjeneste som SendGrid, Mailgun, eller Resend
- **Backend API:** Implementer en API-rute i Next.js for å håndtere skjemainnsendinger

## Fremtidige Forbedringer
- Legg til faktisk bildegalleri for kontoret
- Integrer ekte kontaktskjema med e-postlevering
- Legg til Google Maps for kontorlokalisering
- Implementer blogg eller ressurser-seksjon
- Legg til kundevurderinger/testimonials

## Støtte
For spørsmål om tilpasning eller distribusjon, kontakt utvikleren.

## Lisens
Dette prosjektet er levert som en del av Hárika Creative tjenester.
