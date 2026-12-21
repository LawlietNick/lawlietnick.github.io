---
layout: ../../../layouts/Base.astro
title: "Somekanavat Search Consoleen: näin lisäät Instagramin, TikTokin, X:n ja YouTuben"
description: "Search Console näyttää nyt myös, miten Instagram-, TikTok-, X- ja YouTube-sisältösi näkyy Googlessa. Näin lisäät kanavat ja tulkitset raportteja."
date: 2026-12-21
category: seo
tags: ["SEO", "Search Console", "YouTube", "Instagram", "TikTok", "raportointi"]
draft: true
citations:
  - name: "Search Console Help: About platform properties in Search Console"
    url: "https://support.google.com/webmasters/answer/17148418"
  - name: "Google Search Central Blog: See how content from social and video platforms performs on Google Search (7.7.2026)"
    url: "https://developers.google.com/search/blog/2026/07/search-console-social-video-platforms"
  - name: "Google Search Central Blog: Platform properties roll out globally, plus a new social and video performance guide (29.7.2026)"
    url: "https://developers.google.com/search/blog/2026/07/platform-properties-social-video-guide"
  - name: "Google Search Central Blog: Generative AI performance data and platform properties in the Search Console API (9.12.2026)"
    url: "https://developers.google.com/search/blog/2026/12/search-console-api-ai-platforms"
---

Search Console ei ole enää pelkästään verkkosivuston työkalu. Siihen voi lisätä myös Instagram-, TikTok-, X- ja YouTube-tilit, ja niistä saa samat perustiedot kuin sivustosta: millä hauilla sisältö löytyy, kuinka usein se näkyy ja kuinka moni klikkaa.

Google kutsuu näitä nimellä *platform properties*. Tässä artikkelissa käytän sanaa alustaomaisuus. Käyn läpi, miten tilit lisätään, mitä raportit kertovat ja mitä ne jättävät kertomatta.

## Mitä somekanavat Search Consolessa tarkoittavat?

Jokainen sometili tai kanava on Search Consolessa oma omaisuutensa, samaan tapaan kuin verkkotunnus tai URL-etuliite. Raportit näyttävät, miten tilin sisältö menestyy Google-haussa sekä Discoverissa ja Google Newsissa, jos sisältö näkyy niissä.

Google julkisti ominaisuuden [7.7.2026](https://developers.google.com/search/blog/2026/07/search-console-social-video-platforms) ja kertoi [29.7.2026](https://developers.google.com/search/blog/2026/07/platform-properties-social-video-guide), että se on kaikkien käytettävissä. Joulukuussa 2026 alustaomaisuudet tulivat myös [Search Consolen rajapintaan ja BigQuery-vientiin](https://developers.google.com/search/blog/2026/12/search-console-api-ai-platforms).

Ominaisuus mittaa vain näkyvyyttä Googlessa. Se ei kerro, miten sisältö menestyy itse somepalvelussa.

## Mitkä somekanavat voi lisätä?

[Googlen ohjeen](https://support.google.com/webmasters/answer/17148418) mukaan tuettuja alustoja on neljä:

- Instagram
- TikTok
- X
- YouTube

Esimerkiksi Facebook, LinkedIn ja Pinterest eivät ole listalla. Niiden näkyvyyttä Google-haussa ei siis voi seurata tällä tavalla.

## Ennen kuin aloitat

Tarkista kaksi asiaa:

1. **Millä Google-tilillä omaisuus luodaan?** Omaisuus tulee sen Google-tilin alle, jolla olet kirjautunut Search Consoleen. Jos yrityksen sivusto on jo yhteisellä tai organisaation tilillä, lisää somekanavat samaan paikkaan, jotta data ei hajoa henkilökohtaisille tileille.
2. **Pääsetkö kirjautumaan sometilille?** Omistajuus todennetaan kirjautumalla itse somepalveluun ja hyväksymällä yhteys. DNS-tietuetta tai HTML-tiedostoa ei tarvita, mutta tilin tunnukset tarvitaan.

## Näin lisäät somekanavan Search Consoleen

Vaiheet perustuvat Googlen ohjeeseen. Lainaan painikkeiden nimet englanninkielisestä käyttöliittymästä, joten suomenkielisessä Search Consolessa sanamuoto voi olla eri.

1. Avaa [Search Console](https://search.google.com/search-console) ja kirjaudu oikealla Google-tilillä.
2. Avaa vasemman reunan omaisuusvalikko ja valitse **Add property**. Vaihtoehtoisesti voit aloittaa Search Consolen aloitusnäkymästä, jossa somealustat näkyvät verkkosivuston lisäämisen rinnalla.
3. Valitse **Add** sen alustan kohdalta, jonka haluat lisätä.
4. Kirjaudu somepalveluun ja hyväksy yhteys. Varmista tässä kohdassa, että olet oikealla tilillä, jos hallinnoit useita.
5. Kun omistajuus on todennettu, näet vahvistusviestin. Valitse **Go to property**.

Raportteihin tulee dataa muutaman päivän viiveellä. Alussa kaaviot ovat tyhjiä tai näyttävät vain päivät, joilta dataa on jo kerätty.

**Toista vaiheet jokaiselle tilille.** Jokainen alusta ja jokainen saman alustan tili on oma omaisuutensa. Kaksi YouTube-kanavaa ja yksi Instagram-tili tarkoittavat kolmea omaisuutta.

Jos olet jo ottanut käyttöön Googlen Search-profiilin, Googlen mukaan [saman alustan datan pitäisi olla jo käytettävissä](https://developers.google.com/search/blog/2026/07/platform-properties-social-video-guide) Search Consolessa.

## Pidä yhteys voimassa

Google tarkistaa omistajuuden säännöllisesti. Jos yhteys katkeaa esimerkiksi siksi, että somepalvelun kirjautuminen vanhenee, pääsy omaisuuteen keskeytyy, kunnes todennat sen uudelleen.

Data ei katoa. Uudelleentodennuksen jälkeen näet samat raportit, eikä dataa tarvitse kerätä alusta.

Käytännössä tämä kannattaa kirjata siihen dokumentaatioon, jossa pidetään listaa tunnuksista ja vastuuhenkilöistä. Muuten katkos huomataan vasta, kun joku kaipaa raporttia.

## Mitä raportit näyttävät?

Alustaomaisuudessa on neljä näkymää:

| Raportti | Mitä se näyttää |
| --- | --- |
| Performance | Klikkaukset, näyttökerrat, klikkausprosentti ja keskimääräinen sijainti. Suodatettavissa julkaisun ja hakutermin mukaan Google-haussa, Discoverissa ja Google Newsissa. |
| Insights | Liikenteen trendit, parhaiten menestyvä sisältö ja hakutermiryhmät, joilla sisältö löytyy. |
| Generative AI performance | Näyttökerrat Googlen generatiivisissa AI-näkymissä haussa ja Discoverissa. Näkyy vain, jos niitä on. |
| Achievements | Klikkausmääriin perustuvat virstanpylväät. |

Kaksi tulkintayksityiskohtaa Googlen ohjeesta:

- **Videon klikkaus lasketaan klikkaukseksi**, vaikka video avautuisi Googlen omassa katselunäkymässä eikä käyttäjä siirtyisi somepalveluun.
- **Insights-sivun luvut eivät täsmää keskenään.** Yläosan yhteenveto sisältää kaikki Google-klikkaukset, myös kuva-, video- ja uutishaun. Alempien korttien listat näyttävät vain verkkohaun liikenteen.

## Mitä raportit eivät näytä?

Search Console ei korvaa somepalvelun omaa analytiikkaa. Se ei näytä katselukertoja, katseluaikaa, tykkäyksiä, kommentteja tai seuraajia somepalvelun sisällä. Esimerkiksi TikTok-videon näkyvyys TikTokissa ei näy raporteissa ollenkaan.

Raportissa näkyy vain se osa sisällöstä, jonka Google on löytänyt ja näyttänyt hakutuloksissa. Jos tilin julkaisut eivät näy Googlessa, raportit pysyvät tyhjinä, vaikka tili olisi somepalvelussa aktiivinen.

## Rajapinta ja BigQuery

Joulukuusta 2026 alkaen alustaomaisuudet ovat mukana Search Consolen rajapinnoissa ja [BigQuery-joukkoviennissä](https://developers.google.com/search/blog/2026/12/search-console-api-ai-platforms):

- **Sites API** listaa alustaomaisuudet verkkosivustojen rinnalla. Niiden tunniste alkaa etuliitteellä `sc-creator-profile:`, ja mukana on alusta ja tilin käyttäjänimi, kun se on saatavilla.
- **Search Analytics API** hakee alustaomaisuuden dataa samalla tavalla kuin sivuston dataa. Anna `siteUrl`-parametriksi Sites API:n palauttama tunniste.
- **BigQuery-vienti** otetaan käyttöön alustaomaisuuden asetuksista samaan tapaan kuin sivustolle.

Rajapinnan kautta omaisuuksia ei voi lisätä tai poistaa. Ne lisätään edelleen käyttöliittymässä, ja historiallinen data alkaa päivästä, jolloin omaisuus todennettiin.

Jos raportoit jo sivuston hakudataa BigQueryssä, somekanavien liittäminen samaan näkymään on nyt mahdollista ilman käsin tehtyjä vientejä.

## Mihin dataa kannattaa käyttää?

Googlen oma [analyysiohje](https://developers.google.com/search/blog/2026/07/platform-properties-social-video-guide) ehdottaa muun muassa näitä käyttötapoja:

- **Hakutermiryhmät sisältöideoiksi.** Insights-raportin nousevat ja laskevat aiheet kertovat, mitä Googlesta tulevat ihmiset etsivät.
- **Nousujen huomaaminen.** 24 tunnin suodatin näyttää, jos tuore julkaisu saa yhtäkkiä hakuliikennettä.
- **Vanhan sisällön uusi elämä.** Vanha video, joka alkaa taas saada näkyvyyttä, voi olla hyvä kiinnitettävä julkaisu tai jatko-osan aihe.
- **Muutosten seuranta.** Search Consolen muistiinpanoilla voi merkitä, milloin esimerkiksi YouTube-videon otsikkoa muutettiin, ja seurata, näkyykö muutos hakudatassa.

Itse lisäisin listaan yhden: vertaa sivuston ja somekanavien hakutermejä. Jos sama aihe tuo hakuliikennettä YouTubeen mutta ei sivustolle, se on vihje joko puuttuvasta sivusta tai siitä, että Google pitää videota parempana vastauksena.

## Usein kysyttyä

<details>
<summary>Miksi en näe somealustoja Add property -valikossa?</summary>

Google ilmoitti heinäkuussa 2026, että ominaisuus on kaikkien käytettävissä, mutta ohjesivulla mainitaan yhä vaiheittainen käyttöönotto. Tarkista ensin, että olet kirjautunut oikealla Google-tilillä. Jos alustat eivät silti näy, käyttöönotto ei ehkä ole vielä ehtinyt tilillesi.

</details>

<details>
<summary>Voiko Facebook- tai LinkedIn-sivun lisätä?</summary>

Ei tällä hetkellä. Tuettuja alustoja ovat Instagram, TikTok, X ja YouTube.

</details>

<details>
<summary>Miksi raportit ovat tyhjiä?</summary>

Datan kerääminen kestää muutaman päivän omaisuuden lisäämisen jälkeen. Jos raportit ovat tyhjiä pidempään, tilin sisältö ei todennäköisesti näy Googlen hakutuloksissa, Discoverissa tai Google Newsissa.

</details>

<details>
<summary>Pitääkö jokainen tili lisätä erikseen?</summary>

Kyllä. Jokainen tili tai kanava on oma omaisuutensa, myös saman alustan sisällä.

</details>
