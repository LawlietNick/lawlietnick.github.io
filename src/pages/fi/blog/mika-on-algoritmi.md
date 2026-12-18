---
layout: ../../../layouts/Base.astro
title: "Mikä on algoritmi? Selitys, esimerkit ja algoritmin ero prosessiin"
documentTitle: "Mikä on algoritmi? Esimerkit ja selitys | Niko Karppinen"
description: "Algoritmi on täsmällinen ja vaiheittainen toimintaohje, joka ratkaisee rajatun ongelman tai tuottaa määritellyn tuloksen. Katso käytännön esimerkit."
date: 2026-07-30
category: analytics
tags: ["algoritmit", "data", "päätöksenteko", "prosessit", "tekoäly"]
image: /images/blog/what-is-an-algorithm-steps-and-process.jpeg
imageAlt: "Piirroskilpikonna osoittaa kahta taulua, joista toisessa algoritmi etenee syötteestä vaiheiden kautta tulokseen ja toisessa prosessi haarautuu ja palaa takaisin"
imageCredit: "Luotu OpenAI ImageGenillä"
relatedHeading: "Lisää käytännönläheisiä kirjoituksia"
about:
  - "Algoritmit"
  - "Algoritmin ja prosessin ero"
mentions:
  - "Sosiaalisen median syöte"
  - "Päätöksenteko"
  - "Tekoäly"
---

Algoritmi kuulostaa helposti joltakin, joka asuu hakukoneen konehuoneessa ja ymmärtää vain matematiikkaa. Todellisuudessa algoritmi on **täsmällinen ja vaiheittainen toimintaohje, jonka avulla ratkaistaan rajattu ongelma tai tuotetaan määritelty lopputulos**.

Riittävän tarkka resepti muistuttaa algoritmia. Siinä määritellään käytettävät ainekset, suoritettavat vaiheet ja tavoiteltu lopputulos. Digitaalisessa palvelussa ainesten tilalla voi olla dataa, mutta perusidea on sama.

Pelkkä luettelo aineksista ja valmis kakku eivät silti muodosta algoritmia. Niiden väliin tarvitaan ohjeet, joiden perusteella suorittaja tietää, mitä tehdä jokaisessa vaiheessa. Ohjeen ei pitäisi nojata siihen, että joku arvaa puuttuvat kohdat tai tulkitsee ilmauksen ”paista sopivasti” samalla tavalla kuin ohjeen kirjoittaja.

<div class="algorithm-definition" role="group" aria-label="Algoritmin perusrakenne">
  <p class="algorithm-definition__label">Algoritmia voi kuvata kolmella osalla</p>
  <ol class="algorithm-flow">
    <li><span>01</span><strong>Syöte</strong><small>Mistä tiedosta tai tilanteesta aloitetaan?</small></li>
    <li><span>02</span><strong>Vaiheet</strong><small>Mitä tehdään ja millä ehdoilla?</small></li>
    <li><span>03</span><strong>Tulos</strong><small>Mitä suoritus tuottaa?</small></li>
  </ol>
</div>

> **Lyhyt vastaus:** algoritmi on riittävän täsmällinen sarja vaiheita, joilla lähtötilanteesta tuotetaan määritelty tulos.

Syöte, vaiheet ja tulos auttavat kuvaamaan algoritmin rakennetta. Ne eivät yksin todista, että jokin toiminta on algoritmi. Myös tavallisella työprosessilla, raportilla tai ihmisen tekemällä arviolla voi olla lähtötiedot ja lopputulos.

## Algoritmeja käytetään lähes kaikkialla

Algoritmeja ei käytetä vain sosiaalisen median suosituksiin. Niitä käytetään hakukoneissa, verkkokaupoissa, navigaattoreissa, tietojen lajittelussa ja toimiston jääkaapin täydentämisessä.

<div class="algorithm-examples" role="list" aria-label="Esimerkkejä algoritmien käyttökohteista">
  <div role="listitem"><span>Haku</span><p>Missä järjestyksessä sivut näytetään?</p></div>
  <div role="listitem"><span>Sosiaalinen media</span><p>Missä järjestyksessä julkaisut näytetään?</p></div>
  <div role="listitem"><span>Suoratoistopalvelu</span><p>Mitä katsottavaa suositellaan seuraavaksi?</p></div>
  <div role="listitem"><span>SEO-analyysi</span><p>Mihin järjestykseen löydetyt ongelmat asetetaan?</p></div>
  <div role="listitem"><span>Toimiston jääkaappi</span><p>Milloin juomia pitää tilata lisää?</p></div>
</div>

Kaikissa tapauksissa ratkaistaan rajattu tehtävä ennalta määriteltyjen vaiheiden avulla. Lopputulos voi olla päätös, laskettu arvo, järjestetty lista, suositus tai muunnettu tieto.

## Esimerkki 1: sosiaalisen median syöte

Sosiaalisen median palvelun pitää valita suuresta julkaisujoukosta, missä järjestyksessä julkaisut näytetään. Yksinkertaistettu algoritmi voi toimia näin:

<div class="algorithm-machine" role="group" aria-label="Sosiaalisen median algoritmin toiminta">
  <section>
    <p class="algorithm-machine__eyebrow">Syöte</p>
    <h3>Mitä tietoa käytetään?</h3>
    <ul>
      <li>Tarjolla olevat julkaisut</li>
      <li>Katsotut julkaisut</li>
      <li>Klikkaukset ja kommentit</li>
      <li>Jaetut sisällöt</li>
      <li>Seuratut tilit</li>
    </ul>
  </section>
  <div class="algorithm-machine__rules">
    <p class="algorithm-machine__eyebrow">Vaiheet</p>
    <ol>
      <li>Laske jokaiselle julkaisulle kiinnostavuutta kuvaava arvio.</li>
      <li>Järjestä julkaisut arvion perusteella.</li>
      <li>Valitse korkeimmat arviot saaneet julkaisut näytettäviksi.</li>
    </ol>
  </div>
  <section class="algorithm-machine__result">
    <p class="algorithm-machine__eyebrow">Tulos</p>
    <p>Julkaisut näytetään siinä järjestyksessä, jossa niiden arvioidaan kiinnostavan sinua.</p>
  </section>
</div>

Todelliset suosittelujärjestelmät käyttävät paljon enemmän tietoa ja monimutkaisempia laskentamalleja. Esimerkki näyttää silti niiden perusrakenteen: järjestelmä vastaanottaa tietoa, käsittelee vaihtoehdot määriteltyjen vaiheiden avulla ja tuottaa järjestetyn syötteen.

Tulos ei ole välttämättä hyvä vain siksi, että algoritmi suoritettiin oikein. Jos kiinnostavuutta mitataan huonoilla perusteilla, järjestelmä voi järjestää julkaisut täysin johdonmukaisesti ja silti ärsyttävästi. Kone teki työnsä. Työ vain määriteltiin huonosti.

<div class="feed-sorter" data-feed role="group" aria-labelledby="feed-title" hidden>
  <h3 id="feed-title">Muuta painoja ja katso, miten järjestys muuttuu</h3>
  <p class="feed-sorter__formula">Pisteet = klikkaukset × paino + kommentit × paino + jaot × paino.</p>
  <div class="feed-sorter__weights">
    <label><span>Klikkaukset <output data-w-out="clicks" aria-live="off">1</output></span><input type="range" aria-label="Klikkaukset" min="0" max="5" value="1" data-w="clicks"></label>
    <label><span>Kommentit <output data-w-out="comments" aria-live="off">1</output></span><input type="range" aria-label="Kommentit" min="0" max="5" value="1" data-w="comments"></label>
    <label><span>Jaot <output data-w-out="shares" aria-live="off">1</output></span><input type="range" aria-label="Jaot" min="0" max="5" value="1" data-w="shares"></label>
  </div>
  <ol class="feed-sorter__list" data-feed-list role="list"></ol>
  <p class="feed-sorter__empty" data-feed-empty hidden>Kaikki painot ovat nolla, joten järjestystä ei voi laskea.</p>
  <p class="feed-sorter__note">Julkaisut ja luvut ovat keksittyjä.</p>
</div>

## Esimerkki 2: toimiston jääkaapin juomatilanne

Algoritmin ei tarvitse yrittää ennustaa ihmisen mieltymyksiä. Se voi vastata myös hyvin konkreettiseen kysymykseen: **riittävätkö jääkaapin juomat seuraavaan täyttöön asti?**

<div class="inventory-example" role="group" aria-label="Toimiston jääkaapin juomatilannetta arvioivan algoritmin esimerkki">
  <div class="inventory-example__stock">
    <p class="algorithm-machine__eyebrow">Syöte tänään</p>
    <strong data-f="stock">36</strong>
    <span><span data-f="unit">juomaa</span> jääkaapissa</span>
    <dl data-f-static>
      <div><dt>Arvioitu kulutus</dt><dd>6 / päivä</dd></div>
      <div><dt>Seuraava täyttö</dt><dd>8 päivän kuluttua</dd></div>
    </dl>
    <div class="inventory-controls" data-f-controls hidden>
      <label><span>Juomia jääkaapissa <output data-f-out="stock" aria-live="off">36</output></span><input type="range" aria-label="Juomia jääkaapissa" min="0" max="72" value="36" data-f-in="stock"></label>
      <label><span>Kulutus päivässä <output data-f-out="rate" aria-live="off">6</output></span><input type="range" aria-label="Kulutus päivässä" min="1" max="12" value="6" data-f-in="rate"></label>
      <label><span>Päiviä seuraavaan täyttöön <output data-f-out="days" aria-live="off">8</output></span><input type="range" aria-label="Päiviä seuraavaan täyttöön" min="1" max="14" value="8" data-f-in="days"></label>
    </div>
  </div>
  <div class="inventory-example__calculation">
    <p class="algorithm-machine__eyebrow">Vaiheet</p>
    <p><b><span data-f="rate">6</span> × <span data-f="days">8</span> = <span data-f="need">48</span></b><br>Laske ennen täyttöä tarvittavien juomien määrä.</p>
    <p><b><span data-f="stock">36</span> − <span data-f="need">48</span> = <span data-f="diff">−12</span></b><br>Vertaa nykyistä määrää arvioituun tarpeeseen.</p>
  </div>
  <div class="inventory-example__decision">
    <p class="algorithm-machine__eyebrow">Tulos</p>
    <strong data-f="verdict">Tilaa lisää</strong>
    <p data-f="note">Vähintään 12 juomaa, käytännössä hieman enemmän turvamarginaaliksi.</p>
  </div>
</div>

Tämä on algoritmi, koska ratkaistava tehtävä ja suoritettavat vaiheet on määritelty. Sama laskenta voidaan tehdä uudelleen eri juomamäärällä, kulutusarviolla ja täyttöpäivällä.

Näin torstaina jääkaapissa on muutakin kuin valo ja yksi kaikkien välttelemä sitruunavesi.

## Miten algoritmi eroaa prosessista?

Prosessi ja algoritmi voivat esiintyä samassa työnkulussa, mutta ne kuvaavat eri asioita.

<div class="process-comparison">
  <section>
    <p class="algorithm-machine__eyebrow">Prosessi</p>
    <h3>Kuvaa koko työnkulun</h3>
    <ol>
      <li>Kerää data</li>
      <li>Tarkista sivut</li>
      <li>Priorisoi löydökset</li>
      <li>Raportoi</li>
    </ol>
    <p><strong>Vastaa:</strong> mitä työssä tehdään ja missä järjestyksessä?</p>
  </section>
  <section>
    <p class="algorithm-machine__eyebrow">Algoritmi</p>
    <h3>Ratkaisee rajatun tehtävän</h3>
    <dl>
      <div><dt>Syöte</dt><dd>Sivun liikenne, konversiot ja tekniset virheet</dd></div>
      <div><dt>Vaiheet</dt><dd>Laske sivun merkitys, arvioi virheen vakavuus ja yhdistä arviot</dd></div>
      <div><dt>Tulos</dt><dd>Korkea, keskitasoinen tai matala korjausprioriteetti</dd></div>
    </dl>
    <p><strong>Vastaa:</strong> millä täsmällisillä vaiheilla tulos tuotetaan?</p>
  </section>
</div>

**Prosessi kuvaa laajemman työnkulun. Algoritmi määrittelee, miten rajattu tehtävä suoritetaan tai yksittäinen tulos tuotetaan.**

Algoritmi voi olla yksi vaihe prosessin sisällä. SEO-auditoinnin prosessi voi esimerkiksi sisältää algoritmin, joka asettaa löydetyt ongelmat korjausjärjestykseen. Raportin kirjoittaminen tai asiakkaan kanssa keskusteleminen eivät silti muutu algoritmeiksi vain siksi, että ne ovat saman prosessin osia.

## Tuottaako algoritmi aina hyvän tuloksen?

Ei. Algoritmi voi suorittaa sille annetut vaiheet oikein ja tuottaa silti huonon tai hyödyttömän tuloksen.

Tuloksen laatu riippuu ainakin neljästä asiasta:

1. **Tehtävän määrittelystä.** Algoritmi voi ratkaista väärän ongelman erittäin tehokkaasti.
2. **Syötteen laadusta.** Puutteellinen tai virheellinen data heikentää tulosta.
3. **Vaiheiden oikeellisuudesta.** Virheellinen laskenta tai huonosti määritelty ehto tuottaa väärän tuloksen.
4. **Tavoitteen valinnasta.** Jonkun täytyy päättää, mitä hyvällä tuloksella tarkoitetaan.

<div class="algorithm-reminder">
  <p class="algorithm-reminder__mark" aria-hidden="true">!</p>
  <div>
    <h3>Algoritmi ei poista vastuuta</h3>
    <p>Se tekee suoritustavasta täsmällisen ja toistettavan. Ihmisen tehtäväksi jää määritellä tavoite, valita käytettävä tieto ja arvioida tuloksen seuraukset.</p>
  </div>
</div>

## Algoritmi ja AI

Tekoäly ja algoritmi eivät ole vastakohtia. Tekoälyjärjestelmä toimii algoritmien varassa, koska sekä mallin opettaminen että sen käyttäminen tarvitsevat täsmällisiä vaiheita.

Ero on siinä, mistä säännöt tulevat. Jääkaappiesimerkissä ihminen kirjoitti säännön itse: kulutus kerrottuna päivillä. Koneoppimisessa ihminen määrittelee oppimismenetelmän, ja laskennassa käytettävät painot muodostuvat esimerkkidatasta. Valmis malli suorittaa edelleen määriteltyjä laskentavaiheita, mutta yksittäisen tuloksen perusteita ei voi lukea suoraan ohjeesta samalla tavalla kuin jääkaappilaskurin vaiheita.

Monet generatiiviset tekoälymallit käyttävät vastausta tuottaessaan satunnaisuutta, esimerkiksi valitsevat seuraavan sanan todennäköisyyksien perusteella. Siksi sama pyyntö voi tuottaa eri vastauksen, vaikka menetelmä pysyy samana. Satunnaisuus ei silti tee menetelmästä algoritmin vastakohtaa.

Tekoälystä kannattaa kysyä kolme asiaa: mikä tehtävä on rajattu, mitä dataa mallin opettamiseen on käytetty ja kuka on päättänyt, mitä hyvällä tuloksella tarkoitetaan.

## Yhteenveto

Algoritmi on täsmällinen ja vaiheittainen toimintaohje, jonka avulla ratkaistaan rajattu ongelma tai tuotetaan määritelty tulos. Se voi järjestää hakutuloksia, laskea reitin, lajitella tietoja, priorisoida SEO-löydöksiä tai kertoa, milloin toimiston jääkaappiin pitää tilata lisää juomia.

Syöte, vaiheet ja tulos auttavat kuvaamaan algoritmin rakennetta. Algoritmin tunnistamiseen tarvitaan silti tarkempia kysymyksiä. Samat kysymykset sopivat tekoälyjärjestelmiin, mutta tässä toistettavuus tarkoittaa menetelmän, ei yksittäisen vastauksen toistamista (ks. [Algoritmi ja AI](#algoritmi-ja-ai)).

Kun haluat arvioida, onko jokin toiminta algoritmi, kysy:

<ol data-algo-questions>
  <li>Onko ratkaistava tehtävä tai tuotettava tulos rajattu selkeästi?</li>
  <li>Onko toiminta kuvattu täsmällisinä ja suoritettavina vaiheina?</li>
  <li>Onko jokaisessa vaiheessa selvää, mitä tehdään ja millä ehdolla siirrytään seuraavaan vaiheeseen?</li>
  <li>Voidaanko sama ohje suorittaa uudelleen sallituilla lähtötiedoilla ilman, että suorittajan täytyy keksiä puuttuvia ohjeita?</li>
  <li>Onko suorituksen tuottama tulos tai päättymisehto määritelty?</li>
</ol>

<div class="algorithm-test" data-algo-test role="group" aria-labelledby="algo-test-title" hidden>
  <h3 id="algo-test-title">Onko tämä algoritmi?</h3>
  <div class="algorithm-test__presets" role="group" aria-label="Esimerkkitoiminnot">
    <button type="button" data-preset="fridge" aria-pressed="false">Toimiston jääkaapin täyttölaskenta</button>
    <button type="button" data-preset="feed" aria-pressed="false">Sosiaalisen median syöte (artikkelin esimerkki)</button>
    <button type="button" data-preset="recipe" aria-pressed="false">Resepti, jossa lukee ”paista sopivasti”</button>
    <button type="button" data-preset="meeting" aria-pressed="false">Maanantaipalaveri</button>
  </div>
  <p class="algorithm-test__hint" data-algo-hint>Valitse esimerkki ja vastaa kysymyksiin itse. Voit myös arvioida omaa toimintoasi rastittamalla kohdat, joihin vastaus on kyllä.</p>
  <ul class="algorithm-test__questions">
    <li><label><input type="checkbox" data-q> Onko ratkaistava tehtävä tai tuotettava tulos rajattu selkeästi?</label></li>
    <li><label><input type="checkbox" data-q> Onko toiminta kuvattu täsmällisinä ja suoritettavina vaiheina?</label></li>
    <li><label><input type="checkbox" data-q> Onko jokaisessa vaiheessa selvää, mitä tehdään ja millä ehdolla siirrytään seuraavaan vaiheeseen?</label></li>
    <li><label><input type="checkbox" data-q> Voidaanko sama ohje suorittaa uudelleen sallituilla lähtötiedoilla ilman, että suorittajan täytyy keksiä puuttuvia ohjeita?</label></li>
    <li><label><input type="checkbox" data-q> Onko suorituksen tuottama tulos tai päättymisehto määritelty?</label></li>
  </ul>
  <button type="button" class="algorithm-test__reveal" data-algo-reveal hidden>Näytä oikea vastaus</button>
  <p class="algorithm-test__result" data-algo-result role="status"></p>
</div>

Jos kaikkiin kysymyksiin löytyy vastaus, toimintaa voidaan todennäköisesti kuvata algoritmina. Pelkkä syöte, jonkinlainen käsittely ja lopputulos eivät vielä riitä. Muuten lähes jokainen maanantaipalaverikin olisi algoritmi, eikä siihen ole syytä ryhtyä.
<script>
(function () {
  var MINUS = "−";
  function noun(n) { return n === 1 ? "juoma" : "juomaa"; }
  function fridge() {
    var box = document.querySelector(".inventory-example");
    var controls = box && box.querySelector("[data-f-controls]");
    if (!controls || controls.dataset.ready) return;
    controls.dataset.ready = "true";
    controls.hidden = false;
    box.querySelector("[data-f-static]").hidden = true;
    var inputs = {};
    [].forEach.call(controls.querySelectorAll("[data-f-in]"), function (el) { inputs[el.dataset.fIn] = el; });
    function set(name, text) {
      [].forEach.call(box.querySelectorAll('[data-f="' + name + '"]'), function (el) { el.textContent = text; });
    }
    function update() {
      var stock = +inputs.stock.value, rate = +inputs.rate.value, days = +inputs.days.value;
      var need = rate * days, diff = stock - need;
      [].forEach.call(controls.querySelectorAll("[data-f-out]"), function (o) { o.textContent = inputs[o.dataset.fOut].value; });
      set("unit", noun(stock)); set("stock", stock); set("rate", rate); set("days", days); set("need", need);
      set("diff", diff < 0 ? MINUS + Math.abs(diff) : String(diff));
      if (diff < 0) {
        set("verdict", "Tilaa lisää");
        set("note", "Vähintään " + Math.abs(diff) + " " + noun(Math.abs(diff)) + ", käytännössä hieman enemmän turvamarginaaliksi.");
      } else if (diff === 0) {
        set("verdict", "Juomat riittävät");
        set("note", "Juomia on täsmälleen tarpeen verran, joten varaa ei jää.");
      } else {
        set("verdict", "Juomat riittävät");
        set("note", "Täyttöön asti jää vielä " + diff + " " + noun(diff) + " yli.");
      }
    }
    controls.addEventListener("input", update);
    update();
  }
  var POSTS = [
    { title: "Kissa avaa jääkaapin", clicks: 90, comments: 3, shares: 5 },
    { title: "Riita: ananas pizzassa", clicks: 40, comments: 60, shares: 4 },
    { title: "Uusi raportointityökalu julkaistu", clicks: 30, comments: 5, shares: 20 },
    { title: "Naapurin mökkikuvat", clicks: 20, comments: 12, shares: 1 },
    { title: "Viikon SEO-vinkki", clicks: 55, comments: 8, shares: 12 }
  ];
  function feed() {
    var box = document.querySelector("[data-feed]");
    if (!box || box.dataset.ready) return;
    box.dataset.ready = "true";
    box.hidden = false;
    var list = box.querySelector("[data-feed-list]");
    var inputs = box.querySelectorAll("[data-w]");
    var empty = box.querySelector("[data-feed-empty]");
    function update() {
      var w = {};
      [].forEach.call(inputs, function (el) {
        w[el.dataset.w] = +el.value;
        box.querySelector('[data-w-out="' + el.dataset.w + '"]').textContent = el.value;
      });
      var allZero = !w.clicks && !w.comments && !w.shares;
      var scored = POSTS.map(function (p, i) {
        return { p: p, i: i, score: p.clicks * w.clicks + p.comments * w.comments + p.shares * w.shares };
      }).sort(function (a, b) { return allZero ? a.i - b.i : b.score - a.score || a.i - b.i; });
      empty.hidden = !allZero;
      list.textContent = "";
      scored.forEach(function (s) {
        var li = document.createElement("li");
        var t = document.createElement("strong"); t.textContent = s.p.title;
        var m = document.createElement("small");
        ["klikkaukset " + s.p.clicks, "kommentit " + s.p.comments, "jaot " + s.p.shares].forEach(function (txt) {
          var part = document.createElement("span"); part.textContent = txt; m.appendChild(part);
        });
        var n = document.createElement("span"); n.textContent = s.score; n.setAttribute("aria-label", "pisteet " + s.score);
        li.appendChild(t); li.appendChild(m); li.appendChild(n);
        list.appendChild(li);
      });
    }
    box.addEventListener("input", update);
    update();
  }
  function test() {
    var box = document.querySelector("[data-algo-test]");
    if (!box || box.dataset.ready) return;
    box.dataset.ready = "true";
    box.hidden = false;
    var boxes = [].slice.call(box.querySelectorAll("[data-q]"));
    var presets = [].slice.call(box.querySelectorAll("[data-preset]"));
    var result = box.querySelector("[data-algo-result]");
    var hint = box.querySelector("[data-algo-hint]");
    var reveal = box.querySelector("[data-algo-reveal]");
    var plain = document.querySelector("[data-algo-questions]");
    if (plain) plain.hidden = true;
    // Correct answers with a one-line reason per question, in question order.
    var answers = {
      fridge: { name: "Jääkaapin täyttölaskenta", is: true, a: [
        [1, "Tehtävä on rajattu: riittävätkö juomat seuraavaan täyttöön asti."],
        [1, "Laskenta etenee samoina vaiheina: juomamäärä, kulutus päivässä ja päivät täyttöön."],
        [1, "Vertailu kertoo, tilataanko lisää vai riittävätkö juomat."],
        [1, "Saman laskun voi tehdä uudelleen toisella juomamäärällä, kulutusarviolla ja täyttöpäivällä."],
        [1, "Tulos on yksi kahdesta: tilaa lisää tai juomat riittävät."]
      ] },
      feed: { name: "Sosiaalisen median syöte", is: true, a: [
        [1, "Tehtävä on rajattu: missä järjestyksessä julkaisut näytetään."],
        [1, "Pisteet lasketaan, julkaisut järjestetään ja korkeimmat valitaan."],
        [1, "Painot ja kaava kertovat, miten jokainen julkaisu pisteytetään."],
        [1, "Sama kaava toimii uusille julkaisuille ja eri painoille."],
        [1, "Tuloksena on järjestetty syöte."]
      ] },
      recipe: { name: "”Paista sopivasti” -resepti", is: false, a: [
        [1, "Lopputulos on rajattu: valmis ruoka."],
        [0, "”Paista sopivasti” ei ole täsmällinen vaihe, vaan arvio."],
        [0, "Ohje ei kerro, milloin paistaminen lopetetaan ja siirrytään seuraavaan vaiheeseen."],
        [0, "Eri tekijät tulkitsevat ”sopivasti” eri tavalla, joten puuttuva ohje täytyy keksiä itse."],
        [1, "Valmis ruoka on määritelty lopputulos."]
      ] },
      meeting: { name: "Maanantaipalaveri", is: false, a: [
        [0, "Palaverin tulosta ei yleensä rajata etukäteen."],
        [0, "Keskustelu ei etene täsmällisinä vaiheina."],
        [0, "Siirtymiä aiheesta toiseen ei ole sidottu ehtoihin."],
        [0, "Kaksi palaveria samoilla tiedoilla päätyy harvoin samaan lopputulokseen."],
        [0, "Palaveri päättyy, kun kalenterivaraus loppuu, ei kun tulos on valmis."]
      ] }
    };
    var current = null;
    var touched = false;
    var shown = false;
    var notes = boxes.map(function (c) {
      var n = document.createElement("p");
      n.className = "algorithm-test__answer";
      n.hidden = true;
      c.closest("li").appendChild(n);
      return n;
    });
    function list(a) { return a.length < 2 ? a.join("") : a.slice(0, -1).join(", ") + " ja " + a[a.length - 1]; }
    function hideAnswers() {
      shown = false;
      notes.forEach(function (n) { n.hidden = true; });
    }
    function update() {
      if (current) {
        var ex = answers[current];
        if (!shown) {
          delete result.dataset.state;
          result.textContent = "";
          return;
        }
        var right = 0;
        boxes.forEach(function (c, i) {
          var yes = ex.a[i][0] === 1;
          var match = c.checked === yes;
          if (match) right++;
          notes[i].hidden = false;
          notes[i].dataset.match = match ? "yes" : "no";
          notes[i].textContent = (yes ? "Kyllä. " : "Ei. ") + ex.a[i][1] + (match ? " Vastasit samoin." : " Vastasit toisin.");
        });
        result.dataset.state = ex.is ? "yes" : "no";
        result.textContent = "Vastasit samoin " + right + "/" + boxes.length + " kohdassa. " + ex.name +
          (ex.is ? " on algoritmi." : " ei ole algoritmi.");
        return;
      }
      var missing = [];
      boxes.forEach(function (c, i) { if (!c.checked) missing.push(i + 1); });
      if (!touched) {
        delete result.dataset.state;
        result.textContent = "";
      } else if (!missing.length) {
        result.dataset.state = "yes";
        result.textContent = "Kaikkiin kysymyksiin löytyy vastaus. Toimintaa voidaan todennäköisesti kuvata algoritmina.";
      } else {
        result.dataset.state = "no";
        result.textContent = (boxes.length - missing.length) + "/" + boxes.length + " kyllä. " +
          (missing.length === 1 ? "Kysymykseen " : "Kysymyksiin ") + list(missing) +
          " vastaus ei ole kyllä, joten toimintaa ei vielä voi kuvata algoritmina.";
      }
    }
    presets.forEach(function (b) {
      b.addEventListener("click", function () {
        current = b.dataset.preset;
        boxes.forEach(function (c) { c.checked = false; });
        presets.forEach(function (o) { o.setAttribute("aria-pressed", String(o === b)); });
        hideAnswers();
        hint.textContent = "Vastaa kysymyksiin esimerkin ”" + answers[current].name + "” kannalta ja paina sitten Näytä oikea vastaus.";
        reveal.hidden = false;
        update();
      });
    });
    reveal.addEventListener("click", function () {
      shown = true;
      update();
    });
    boxes.forEach(function (c) {
      c.addEventListener("change", function () {
        touched = true;
        update();
      });
    });
    update();
  }
  function sliders() {
    [].forEach.call(document.querySelectorAll(".inventory-controls input, .feed-sorter__weights input"), function (el) {
      if (el.dataset.styled) return;
      el.dataset.styled = "true";
      function sync() {
        el.style.setProperty("--p", (el.value - el.min) / (el.max - el.min));
        el.style.setProperty("--dot", +el.value === +el.max ? "transparent" : "var(--fill)");
      }
      el.addEventListener("input", sync);
      sync();
    });
  }
  function init() { fridge(); feed(); test(); sliders(); }
  if (!window.__algorithmArticleInit) {
    window.__algorithmArticleInit = true;
    document.addEventListener("astro:page-load", init);
  }
  if (document.readyState !== "loading") init(); else document.addEventListener("DOMContentLoaded", init);
})();
</script>
