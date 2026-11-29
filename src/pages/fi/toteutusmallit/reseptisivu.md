---
layout: ../../../layouts/Base.astro
title: "Reseptisivu: rakenne, toiminnot ja Recipe-schema"
documentTitle: "Reseptisivun toteutusmalli ja Recipe-schema"
description: "Reseptisivun malli: ainekset ja vaiheet ryhmissä, määrien skaalaus, vaihekuvat ja Recipe-merkintä, joka syntyy samasta datasta kuin sivu."
date: 2026-11-29
category: templates
primaryCategory: seo
order: 4
icon: "🥐"
art: recipe
summary: "Toimiva reseptisivu esimerkkinä: rakenne, Recipe-merkinnän kentät ja entiteetit, toteutus yhdestä tietolähteestä, yleisimmät virheet ja tarkistuslista."
tags: ["Recipe", "rakenteinen data", "JSON-LD", "Schema.org"]
image: "/images/blog/recipe-page-structured-data.jpeg"
imageAlt: "Kilpikonna pitelee keittiössä pellillistä pullia, ja pieni robotti lukee samaa reseptikorttia suurennuslasilla."
imageCredit: "Luotu OpenAI ImageGenillä"
draft: false
about:
  - "Reseptisivu"
  - "Recipe-rakenteinen data"
mentions:
  - "Schema.org"
citations:
  - name: "Recipe (Recipe, HowTo, ItemList) structured data"
    url: "https://developers.google.com/search/docs/appearance/structured-data/recipe"
  - name: "General structured data guidelines"
    url: "https://developers.google.com/search/docs/appearance/structured-data/sd-policies"
  - name: "Introduction to structured data markup in Google Search"
    url: "https://developers.google.com/search/docs/appearance/structured-data/intro-structured-data"
  - name: "Schema.org: Recipe"
    url: "https://schema.org/Recipe"
  - name: "Schema.org: HowToStep"
    url: "https://schema.org/HowToStep"
  - name: "Schema.org: HowToSection"
    url: "https://schema.org/HowToSection"
  - name: "Schema.org: NutritionInformation"
    url: "https://schema.org/NutritionInformation"
# Valokuvat: Niko Karppinen. Julkaistaan toistaiseksi vain suomeksi (Niko vahvisti 2026-11-29); EN-pari myöhemmin
---

Reseptisivulla on kaksi lukijaa. Toinen seisoo keittiössä jauhoiset sormet puhelimen edessä. Toinen on hakukone, joka ei ole koskaan leiponut mitään.

Molemmat haluavat saman: selkeät ainekset, määrät ja vaiheet. Ihminen lukee ne sivulta, hakukone koodista.

Esimerkkinä on toimiva sivu: [Äntin unelmapulla](/fi/toteutusmallit/reseptisivu/antin-unelmapulla/). Resepti on äitini, ja kuvat otin itse leipomisen eri vaiheissa.

## Mitä esimerkkisivulla on?

1. **Ainekset ja valmistus vierekkäin.** Leveällä näytöllä ainekset ovat vasemmalla ja vaiheet oikealla. Puhelimella osiot ovat allekkain.
2. **Ainekset ryhmissä.** Pohja, kuorrute ja täyte ovat omina listoinaan, ja määrä on omassa sarakkeessaan. Yksiköt on lyhennetty (dl, g, tl), jotta skaalattukin määrä mahtuu riville.
3. **Pellien määrä.** Yksi pelti leikataan 24 palaksi (4 × 6). Plus- ja miinusnapilla kaikki määrät ja palamäärä skaalautuvat pellien mukaan. Vaiheiden tekstit ja ajat pysyvät ennallaan: kaksikin peltiä paistetaan noin 15 minuuttia kumpikin.
4. **Kuvat vaiheiden kohdalla.** Pääkuva näyttää valmiin pullan. Jokainen vaihekuva on sen vaiheen alla, jota se esittää. Näin lukija näkee, miltä taikinan pitäisi missäkin kohdassa näyttää.
5. **Vaiheet tehdyksi.** Kun lukija napauttaa vaiheen numeroa, vaihe merkitään tehdyksi ja sen teksti yliviivataan. Näin jauhoisin sormin näkee helposti, mihin jäi.
6. **Ravintosisältö 100 grammaa ja palaa kohden.** Sivun koodi laskee arvot suoraan ainesluettelosta, ja jokaisessa ruudussa näkyvät molemmat. Yhdessä palassa on noin 212 kcal. Maidon ja vaniljakastikkeen arvot ovat pakkauksista, muiden ainesten tyypillisiä arvoja. Sivulla kerrotaan, että luvut ovat suuntaa antavia.

Tulosteesta jäävät pois säätimet ja napit, joten paperille tulevat ainekset ja vaiheet.

## Mikä Recipe-merkintä on?

Recipe-merkintä kertoo hakukoneelle koneluettavassa muodossa saman kuin sivu: nimen, ainekset, vaiheet, ajat ja kuvat. Google voi näyttää reseptin rikkaana tuloksena Haussa ja Google Kuvissa. Oikein tehty merkintä tekee sivusta kelpoisen rikkaaseen tulokseen, mutta ei takaa sitä.

### Kolme eri kysymystä

Schema-ohjeissa sekoittuu usein kolme eri asiaa. Ne kannattaa pitää erillään, koska sama jako pätee jokaiseen schema-tyyppiin:

1. **Mitä voi kuvata?** Sen määrittää [Schema.org](https://schema.org/Recipe). Recipe-tyypillä on kymmeniä ominaisuuksia.
2. **Mitä Google käyttää?** [Googlen Recipe-ohje](https://developers.google.com/search/docs/appearance/structured-data/recipe) listaa pakolliset ja suositellut kentät rikkaita tuloksia varten. Lista on paljon lyhyempi.
3. **Mitä kannattaa julkaista?** Tämä on oma suositukseni. Julkaise kentät, joiden tiedot ovat oikeasti sivulla ja joita pystyt ylläpitämään.

Esimerkiksi `suitableForDiet` on Schema.orgin Recipe-ominaisuus, mutta Googlen ohjeen kenttälistalla sitä ei ole. Sen voi lisätä, mutta rikkaaseen tulokseen se ei vaikuta Googlen ohjeen perusteella.

### Googlen pakolliset ja suositellut kentät

**Pakolliset:** `name` ja `image`. Kuvan pitää esittää valmista ruokaa, ja Googlen pitää pystyä indeksoimaan se. Google suosittelee kolmea kuvasuhdetta: 16:9, 4:3 ja 1:1. Jokaisessa kuvassa kannattaa olla vähintään 50 000 pikseliä (leveys × korkeus).

**Suositellut:**

| Kenttä | Mitä siihen tulee |
|---|---|
| `recipeIngredient` | Yksi tekstirivi ainesta kohden, määrä mukana |
| `recipeInstructions` | Vaiheet `HowToStep`-olioina, tarvittaessa `HowToSection`-ryhmissä |
| `recipeYield` | Annosmäärä. Googlen ohjeen mukaan pelkkä luku, esimerkiksi `"12"` |
| `prepTime`, `cookTime`, `totalTime` | Ajat ISO 8601 -muodossa, esim. `PT15M`. Joko `totalTime` tai sekä `prepTime` että `cookTime` |
| `author`, `datePublished`, `description` | Reseptin tekijä, julkaisupäivä ja lyhyt kuvaus |
| `recipeCategory`, `recipeCuisine`, `keywords` | Ruokalaji, keittiö ja muut hakusanat. `keywords` ei toista kahta edellistä |
| `nutrition.calories` | Energia annosta kohden. Vaatii, että `recipeYield` kertoo annosmäärän |
| `aggregateRating`, `video` | Arviot ja video, kumpikin omien ohjeidensa mukaan |

Vaiheissa `HowToStep` tarvitsee `text`-kentän, ja suositeltuja ovat `name`, `url`, `image` ja `video`. `HowToSection` tarvitsee nimen (`name`) ja vaiheet (`itemListElement`).

## Millä sivulla käytetään mitäkin merkintää?

Recipe kuuluu sivulle, jonka pääsisältö on yksi resepti. Muille reseptiaiheisille sivuille sopii eri merkintä. Taulukko on toteutussuositus, ei Googlen vaatimuslista:

| Sivutyyppi | Merkintä |
|---|---|
| Yksittäinen reseptisivu | `Recipe` ja sivun `WebPage` |
| Reseptikokoelma tai -kategoria | `CollectionPage` ja `ItemList`, jossa linkit reseptisivuihin |
| Reseptin tekijän esittelysivu | `ProfilePage` ja `Person` |
| Artikkeli reseptisivujen tekemisestä | `BlogPosting` tai `Article`, kuten tällä sivulla |
| Murupolku | `BreadcrumbList` |
| Valmistusvaihe | `HowToStep` osana `Recipe`-merkintää, ei omana sivunaan |
| Valmistusvideo | `VideoObject` reseptin `video`-kentässä |

Googlen ohjeissa väärän merkinnän esimerkkinä on puusepän sivusto, joka merkitsi ohjeensa resepteiksi. Kirjahyllyä ei kuitenkaan paisteta uunissa. Samasta syystä artikkeli, joka vain mainitsee reseptin, ei saa Recipe-merkintää.

## Miten resepti, sivu ja ihmiset liittyvät toisiinsa?

Merkintä kuvaa asioita ja niiden suhteita. Esimerkkisivulla asioita on neljä:

| Entiteetti | Tunniste | Suhde |
|---|---|---|
| Resepti (`Recipe`) | `…/antin-unelmapulla/#recipe` | Sivun pääsisältö (`mainEntityOfPage`) |
| Sivu (`WebPage`) | `…/antin-unelmapulla/` | Sivuston yhteinen graafi |
| Reseptin tekijä (`Person`) | ei tunnistetta | Reseptin `author`: Änti |
| Sivun julkaisija (`Person`) | `https://karppinen.one/#person` | Reseptin `publisher`: minä |

Reseptin tekijä ja sivun tekijä ovat eri asioita. Google määrittelee `author`-kentän henkilöksi tai organisaatioksi, joka kirjoitti reseptin. Tässä se on äitini. Minä julkaisen sivun, joten olen `publisher`.

Tein tämän virheen itse: merkinnässä oli hetken tekijänä Niko Karppinen, eli sivun kirjoittaja eikä reseptin tekijä. Virhe on helppo tehdä, koska sivuston muilla sivuilla kirjoittaja ja tekijä ovat sama henkilö.

`@id` on entiteetin pysyvä tunniste. Se näyttää URL-osoitteelta, mutta toimii vain viittauksen avaimena. Henkilö kuvataan kerran sivuston yhteisessä graafissa, ja muut kohdat viittaavat siihen pelkällä tunnisteella: `{ "@id": "https://karppinen.one/#person" }`. Kun tiedot ovat yhdessä paikassa, ne eivät ala erota toisistaan.

Äntillä ei ole omaa sivua sivustolla, joten hänet kuvataan suoraan reseptin sisällä ilman `@id`-tunnistetta. Jos hänelle tulisi esittelysivu, hän saisi oman tunnisteen ja resepti viittaisi siihen.

## Yksi tietolähde, kaksi esitystapaa

Esimerkkisivun koodissa ainekset, vaiheet ja ajat ovat yhdessä paikassa. Siitä rakennetaan sekä näkyvä sivu että JSON-LD. Jos joku muuttaa kohotusaikaa, muutos näkyy sivulla ja merkinnässä yhtä aikaa.

Käsin kirjoitettu JSON-LD on kuin keittokirjan sisällysluettelo, jota kukaan ei päivitä. Julkaisupäivänä se pitää paikkansa, sen jälkeen ei välttämättä. Suositukseni on siis yksi tietolähde ja kaksi esitystapaa.

Esimerkkisivulla ainekset ja vaiheet muuttuvat merkinnäksi näin (Astro, lyhennetty):

```js
const recipe = {
  "@type": "Recipe",
  recipeIngredient: ingredients.flatMap((group) => group.items.map(lineText)),
  recipeInstructions: numbered.map((group) => ({
    "@type": "HowToSection",
    name: group.name,
    itemListElement: group.items.map((step) => ({
      "@type": "HowToStep",
      text: step.text,
      url: `${canonical}#vaihe-${step.n}`,
    })),
  })),
};
```

Sama `ingredients`-lista tulostaa sivulle ainesrivit, ja sama `numbered`-lista vaiheet. Merkintä ei voi kertoa eri määrää kuin sivu.

Myös ravintoarvot lasketaan samasta listasta. Jokaisella aineksella on avain, jolla koodi hakee yhden yksikön painon (esimerkiksi desilitra vehnäjauhoja painaa 60 g) ja aineksen ravintoarvot. Kun voin määrä muuttuu ainesluettelossa, muuttuvat myös sivun ravintoruudut ja merkinnän kalorit.

| Asia | Suositus |
|---|---|
| Tietolähde | CMS:n kentät, JSON-tiedosto tai tietokanta, ei vapaa teksti |
| Merkinnän muodostus | Automaattisesti sivupohjassa |
| Muoto | JSON-LD, jota [Google suosittelee](https://developers.google.com/search/docs/appearance/structured-data/intro-structured-data) |
| Sijainti | HTML:n `head`- tai `body`-osa |
| Tunnisteet | Pysyvät `@id`-tunnisteet, jotka eivät muutu julkaisun jälkeen |
| Määrien skaalaus | Vain käyttöliittymässä. Merkintään tulee perusmäärä |
| Päivitys | Muuta tietolähdettä, älä merkintää erikseen |
| Puuttuva tieto | Jätä kenttä pois. Älä keksi arvoa |

### Esimerkkisivun merkintä

Lyhennettynä merkintä näyttää tältä:

```json
{
  "@context": "https://schema.org",
  "@type": "Recipe",
  "@id": "https://karppinen.one/fi/toteutusmallit/reseptisivu/antin-unelmapulla/#recipe",
  "name": "Äntin unelmapulla",
  "author": { "@type": "Person", "name": "Änti" },
  "publisher": { "@id": "https://karppinen.one/#person" },
  "datePublished": "2026-11-29T00:00:00+02:00",
  "prepTime": "PT30M",
  "cookTime": "PT15M",
  "totalTime": "PT1H25M",
  "recipeYield": "24",
  "recipeCategory": "Leivonnaiset",
  "recipeCuisine": "Suomalainen",
  "keywords": "pulla, vaniljakastike, pellillinen, myyjäiset",
  "nutrition": {
    "@type": "NutritionInformation",
    "servingSize": "1 pala",
    "calories": "212 calories"
  },
  "recipeIngredient": ["1 ps kuivahiivaa", "2,5 dl 42-asteista maitoa", "…"],
  "recipeInstructions": [
    {
      "@type": "HowToSection",
      "name": "Pohja",
      "itemListElement": [
        {
          "@type": "HowToStep",
          "name": "Liuota hiiva",
          "text": "Sekoita kuivat aineet keskenään, mutta jätä hiiva pois. …",
          "url": "https://karppinen.one/fi/toteutusmallit/reseptisivu/antin-unelmapulla/#vaihe-1"
        }
      ]
    }
  ]
}
```

<details>
<summary>Koko merkintä</summary>

Kuvien osoitteet on lyhennetty. Astro lisää tiedostonimiin tarkisteen, joten julkaistut osoitteet ovat pidempiä.

```json
{
  "@context": "https://schema.org",
  "@type": "Recipe",
  "@id": "https://karppinen.one/fi/toteutusmallit/reseptisivu/antin-unelmapulla/#recipe",
  "name": "Äntin unelmapulla",
  "description": "Änti on äitini, ja tämä on hänen reseptinsä. Unelmapulla teki kauppansa varsinkin ala-asteen myyjäisissä. Pehmeä pohja, kullanruskeat voi-sokerikierteet ja vaniljakastike kierteiden välissä, kaikki samalla pellillä. Ohje käskee odottamaan, että pulla jäähtyy. Se on reseptin vaikein vaihe.",
  "inLanguage": "fi",
  "author": {
    "@type": "Person",
    "name": "Änti"
  },
  "publisher": {
    "@id": "https://karppinen.one/#person"
  },
  "datePublished": "2026-11-29T00:00:00+02:00",
  "mainEntityOfPage": {
    "@id": "https://karppinen.one/fi/toteutusmallit/reseptisivu/antin-unelmapulla/"
  },
  "image": [
    "https://karppinen.one/_astro/hero-dream-buns-close-up.…1600x900.jpg",
    "https://karppinen.one/_astro/hero-dream-buns-close-up.…1600x1200.jpg",
    "https://karppinen.one/_astro/hero-dream-buns-close-up.…1500x1500.jpg"
  ],
  "prepTime": "PT30M",
  "cookTime": "PT15M",
  "totalTime": "PT1H25M",
  "recipeYield": "24",
  "recipeCategory": "Leivonnaiset",
  "recipeCuisine": "Suomalainen",
  "keywords": "pulla, vaniljakastike, pellillinen, myyjäiset",
  "nutrition": {
    "@type": "NutritionInformation",
    "servingSize": "1 pala",
    "calories": "212 calories"
  },
  "recipeIngredient": [
    "1 ps kuivahiivaa",
    "2,5 dl 42-asteista maitoa",
    "150 g sulatettua voita",
    "2 kananmunaa",
    "0,5 dl sokeria",
    "0,5 tl suolaa",
    "n. 10 dl vehnäjauhoja",
    "1 ps vaniljakastikejauhetta (esim. Coop)",
    "2,5 dl maitoa",
    "100 g voita",
    "1,5 dl sokeria",
    "n. 2 tl vaniljasokeria"
  ],
  "recipeInstructions": [
    {
      "@type": "HowToSection",
      "name": "Pohja",
      "itemListElement": [
        {
          "@type": "HowToStep",
          "name": "Liuota hiiva",
          "text": "Sekoita kuivat aineet keskenään, mutta jätä hiiva pois. Lämmitä maito 42-asteiseksi, lisää hiiva ja anna sen liueta hetki.",
          "url": "https://karppinen.one/fi/toteutusmallit/reseptisivu/antin-unelmapulla/#vaihe-1"
        },
        {
          "@type": "HowToStep",
          "name": "Sekoita ja kohota",
          "text": "Kaada maito-hiivaseos kuivien aineiden joukkoon. Lisää sulatettu voi ja kananmunat. Sekoita taikina tasaiseksi. Anna kohota noin 40 minuuttia.",
          "url": "https://karppinen.one/fi/toteutusmallit/reseptisivu/antin-unelmapulla/#vaihe-2",
          "image": "https://karppinen.one/_astro/01-dough-in-bowl.…1200x1600.jpg"
        }
      ]
    },
    {
      "@type": "HowToSection",
      "name": "Pelti ja kastike",
      "itemListElement": [
        {
          "@type": "HowToStep",
          "name": "Kaulitse pohja ja tee kastike",
          "text": "Laita uuni lämpenemään 225 asteeseen. Jaa taikina kahteen osaan ja kaulitse toinen osa tasaiseksi pellille. Valmista vaniljakastike sekoittamalla jauhe 2,5 desilitraan maitoa.",
          "url": "https://karppinen.one/fi/toteutusmallit/reseptisivu/antin-unelmapulla/#vaihe-3",
          "image": "https://karppinen.one/_astro/02-dough-base-on-baking-tray.…1200x900.jpg"
        }
      ]
    },
    {
      "@type": "HowToSection",
      "name": "Täyte",
      "itemListElement": [
        {
          "@type": "HowToStep",
          "name": "Levitä voi ja sokeri",
          "text": "Kaulitse taikinan toinen osa levyksi. Sekoita täytteen sokerit keskenään. Levitä voi levylle ja ripottele suurin osa sokerisekoituksesta sen päälle.",
          "url": "https://karppinen.one/fi/toteutusmallit/reseptisivu/antin-unelmapulla/#vaihe-4",
          "image": "https://karppinen.one/_astro/03-rolling-out-dough.…1200x1600.jpg"
        },
        {
          "@type": "HowToStep",
          "name": "Rullaa ja leikkaa",
          "text": "Kääri taikina tiukaksi rullaksi ja leikkaa siitä sormenpaksuisia siivuja.",
          "url": "https://karppinen.one/fi/toteutusmallit/reseptisivu/antin-unelmapulla/#vaihe-5"
        }
      ]
    },
    {
      "@type": "HowToSection",
      "name": "Kokoaminen ja paisto",
      "itemListElement": [
        {
          "@type": "HowToStep",
          "name": "Kokoa pelti",
          "text": "Aseta siivut pellillä olevan taikinan päälle leikkauspuoli ylöspäin ja hieman kallelleen. Kaada vaniljakastike enimmäkseen siivujen päälle ja ripottele loput sokerisekoituksesta pinnalle.",
          "url": "https://karppinen.one/fi/toteutusmallit/reseptisivu/antin-unelmapulla/#vaihe-6",
          "image": "https://karppinen.one/_astro/06-bun-slices-on-tray.…1200x900.jpg"
        },
        {
          "@type": "HowToStep",
          "name": "Paista",
          "text": "Paista uunin keskitasossa noin 15 minuuttia, kunnes pinta on hieman ruskistunut ja saanut väriä.",
          "url": "https://karppinen.one/fi/toteutusmallit/reseptisivu/antin-unelmapulla/#vaihe-7",
          "image": "https://karppinen.one/_astro/07-custard-buns-in-oven.…1200x900.jpg"
        }
      ]
    },
    {
      "@type": "HowToSection",
      "name": "Valmis",
      "itemListElement": [
        {
          "@type": "HowToStep",
          "name": "Anna jäähtyä",
          "text": "Odota, että pulla jäähtyy, ja nauti.",
          "url": "https://karppinen.one/fi/toteutusmallit/reseptisivu/antin-unelmapulla/#vaihe-8",
          "image": "https://karppinen.one/_astro/08-baked-dream-buns-on-tray.…1200x900.jpg"
        }
      ]
    }
  ]
}
```

</details>

Esimerkin merkinnän ratkaisut:

- **`recipeIngredient` on pelkkää tekstiä**, sama rivi kuin sivulla. Merkintään tulee perusmäärä, ei lukijan skaalaamaa määrää.
- **`HowToSection`-ryhmiä käytetään vain, kun resepti oikeasti jakautuu osiin.** Googlen ohjeen mukaan ”most recipes don't have sections”. Unelmapullassa pohja, täyte ja kokoaminen tehdään eri vaiheissa, joten ryhmät ovat paikallaan. Saman ruoan eri versiot ovat erillisiä Recipe-olioita, eivät osioita.
- **`image` sisältää saman kuvan kolmena rajauksena** (16:9, 4:3 ja 1:1). Rajaukset tehdään buildissa yhdestä valokuvasta, joten erillisiä kuvatiedostoja ei tarvita. Kuvallisilla vaiheilla on lisäksi `HowToStep.image`, yksi osoite vaihetta kohden kuten Googlen esimerkissä. Jos vaiheessa on useita kuvia, merkintään tulee ensimmäinen.
- **`totalTime` sisältää odottelun.** Työaika on 30 minuuttia (`prepTime`) ja paisto 15 minuuttia (`cookTime`). Lisäksi taikina kohoaa 40 minuuttia, joten `totalTime` on 1 h 25 min eikä vain näiden kahden summa. Sivulla sama näkyy muodossa ”Valmistusaika: 1 h 25 min, aktiivinen 30 min / passiivinen 55 min”.
- **`description` on sama teksti kuin herossa näkyvä ingressi.** Meta-kuvaus on lyhyempi, koska hakutulos katkaisee pitkän tekstin. Merkintään saa tulla koko ingressi.
- **`recipeYield` on palojen määrä lukuna** (`"24"`), koska Google haluaa annosmäärän pelkkänä lukuna. `nutrition.calories` on energia yhtä palaa kohden: pellin energia jaettuna 24:llä. Paistaminen haihduttaa vettä mutta ei energiaa, joten luku on sama raaka- ja paistopainosta laskettuna. Muut ravintoarvot näkyvät vain sivulla, koska Googlen reseptiohje mainitsee merkinnästä vain kalorit.
- **`calories` on tekstiä, esimerkiksi `"212 calories"`.** Muoto on sama kuin Googlen omassa esimerkissä. Osa validaattoreista varoittaa silti (”Text value where Energy is expected”), koska Schema.org määrittelee Energyn omaksi tyypikseen. Varoituksen voi ohittaa.
- **`recipeCategory`, `recipeCuisine` ja `keywords` näkyvät myös sivulla**, Valmistusaika-rivin alla: ”Ruokalaji: Leivonnaiset · Keittiö: Suomalainen · Hakusanat: pulla, vaniljakastike, pellillinen, myyjäiset”. Hakusanoissa ei toisteta ruokalajia eikä keittiötä.
- **Jokaisella vaiheella on lyhyt nimi** (`HowToStep.name`), esimerkiksi ”Liuota hiiva”. Nimi näkyy sivulla vaiheen tekstin yläpuolella. Ryhmien nimet (Pohja, Täyte ja niin edelleen) ovat `HowToSection`-tasolla.
- **Jokaisella vaiheella on oma ankkuri** (`#vaihe-1`), ja `HowToStep.url` osoittaa siihen. Vaiheen tekstiin ei kirjoiteta ”Vaihe 1”, koska numero kuuluu sivun käyttöliittymään.

## Mitkä virheet ovat yleisimpiä?

[Googlen yleisten ohjeiden](https://developers.google.com/search/docs/appearance/structured-data/sd-policies) mukaan merkinnän pitää kuvata sivun sisältö totuudenmukaisesti. Siihen ei saa merkitä mitään, mitä lukija ei näe. Moni alla olevista virheistä rikkoo tätä periaatetta.

| Vältä tätä | Tee mieluummin näin |
|---|---|
| Merkinnässä on eri määrät kuin sivulla | Muodosta molemmat samasta tietolähteestä |
| Merkintään lisätään keksittyjä arvioita | Lisää `aggregateRating` vasta, kun sivulla on aitoja arvioita |
| Pääkuvana on raaka-aine tai keskeneräinen vaihe | Käytä valmiin ruoan kuvaa |
| Kaikki vaiheet ovat yhtenä pitkänä tekstinä | Tee jokaisesta vaiheesta oma `HowToStep` |
| Jokainen vaihe on oma `HowToSection` | Ryhmittele vain aidot työvaiheet |
| Kalorit 100 grammaa kohden merkitään annoskaloreiksi | Laske [energia annosta kohden](https://schema.org/NutritionInformation) ja anna `recipeYield` lukuna |
| Sivun kirjoittaja päätyy automaattisesti reseptin tekijäksi | Erota `author` ja `publisher` |
| Recipe-merkintä lisätään sivulle, joka vain mainitsee reseptin | Valitse merkintä sivun pääsisällön mukaan |
| Puuttuvat tiedot jätetään tyhjiksi kentiksi | Jätä puuttuvat valinnaiset kentät kokonaan pois |
| Sivu on noindex, mutta siltä odotetaan rikasta tulosta | Googlen ohjeen mukaan merkittyjä sivuja ei estetä noindexillä |

## Mitä esimerkistä vielä puuttuu?

Googlen suosittelemista kentistä merkinnässä ei vielä ole näitä:

1. **`aggregateRating`.** Arviot lisätään vasta, kun sivulla on aitoja lukijoiden arvioita.
2. **`video`.** Reseptistä ei ole videota.

Esimerkkisivu on lisäksi noindex, koska se on malli. Siksi se ei voi saada rikasta tulosta, vaikka merkintä olisi kunnossa.

## Mitä muuta reseptisivulla kannattaa olla?

Näitä esimerkkisivulla ei vielä ole:

- **Huomautus skaalauksesta:** määrät kertautuvat, mutta paistoaika ja vaiheiden sanamuodot eivät.
- **Korvaavat aineet ja vinkit:** esimerkiksi mitä tehdä, jos kastike on liian juoksevaa.
- **Säilytys ja pakastus:** kuinka kauan valmis pulla säilyy ja kestääkö se pakastamisen.
- **Ruokavaliomerkinnät:** vain, jos ne on tarkistettu jokaisesta aineksesta.
- **Kokoelmasivu:** tarpeen, kun reseptejä on useita. Googlen karuselli vaatii `ItemList`-merkinnän ja sivun, joka listaa kokoelman reseptit.

## Miten merkinnän voi testata?

Käy nämä läpi ennen julkaisua ja aina, kun sivupohja muuttuu:

1. **Merkintä on validia Schema.orgia.** Tarkista [Schema Markup Validatorilla](https://validator.schema.org/). Se löytää myös rikkinäisen JSON:n.
2. **Googlen vaatimukset täyttyvät.** Aja [Rich Results Test](https://search.google.com/test/rich-results). Noindex-sivun voi testata syöttämällä koodin URL-osoitteen sijaan.
3. **Merkintä vastaa sivua.** Vertaa aineksia, määriä, aikoja, kuvia ja tekijää näkyvään sisältöön.
4. **Kuvat latautuvat.** Avaa jokainen `image`-osoite. Kuvien pitää olla indeksoitavissa, eikä robots.txt saa estää niitä.
5. **Viittaukset osuvat.** Jokaiselle `@id`-viittaukselle löytyy saman sivun graafista olio, ja roolit (`author`, `publisher`) ovat oikein.
6. **Annosmäärä ja ravintoarvot sopivat yhteen.** Jos merkinnässä on `nutrition.calories`, `recipeYield` on lukuna ja kalorit annosta kohden.
7. **Päivitys menee molempiin.** Muuta tietolähteessä yhtä määrää ja tarkista, että sekä sivu että merkintä muuttuvat.
8. **Google näkee julkaistun version.** Tarkista sivu Search Consolen URL-tarkistuksella.
9. **Seuranta on käynnissä.** Seuraa reseptien rikkaita tuloksia Search Consolen tilaraportista.

**TL;DR:** Tee sivu ensin sille, joka leipoo. Rakenna merkintä samasta datasta kuin sivu ja merkitse vain se, mikä sivulla näkyy. Jos tieto puuttuu, jätä kenttä pois. Testaa ennen julkaisua ja aina, kun sivupohja muuttuu.
