import { ADDITIONAL_KNOWLEDGE_ARTICLES } from "./additionalKnowledgeArticles.js"
import { GUIDE_ARTICLES } from "./guideArticles.js"
import { IMPORTED_KNOWLEDGE_ARTICLES } from "./importedKnowledgeArticles.js"
import { PPWR_KNOWLEDGE_ARTICLE } from "./ppwrKnowledgeArticle.js"
import { PEAK_SURCHARGE_ARTICLE } from "./peakSurchargeArticle.js"
import { SHIPPING_RATES_2027_ARTICLE } from "./shippingRates2027Article.js"
import { WOOCOMMERCE_GUIDE_ARTICLE } from "./woocommerceGuideArticle.js"

const NEWS_ARTICLES = {
  ...SHIPPING_RATES_2027_ARTICLE,
  ...PEAK_SURCHARGE_ARTICLE,
}

const RAW_KNOWLEDGE_ARTICLES = {
  ...NEWS_ARTICLES,
  "/kennisbank/gofo-voor-webshops": {
    title: "Is GOFO de beste vervoerder voor jouw webshop?",
    seoTitle: "GOFO voor je webshop: voordelen en aandachtspunten | Sendwise",
    description:
      "Past GOFO bij jouw webshop? Bekijk tarieven, landelijke dekking, bezorgpogingen, pickupmogelijkheden en aandachtspunten voor een veilige test.",
    excerpt:
      "Ontdek wanneer GOFO interessant is voor je webshop en hoe je deze nieuwere vervoerder gecontroleerd naast je huidige bezorgopties test.",
    type: "Blog",
    category: "Vervoerders",
    readTime: "± 6 min",
    publishedTime: "2026-08-18",
    image: "/kennisbank-gofo-bezorger.jpg",
    imageAlt: "GOFO-bezorger met een pakket bij een bestelbus",
    quickAnswer:
      "GOFO kan interessant zijn voor webshops die scherpe tarieven zoeken en openstaan voor een nieuwere vervoerder. GOFO meldt sinds 2026 landelijke dekking en drie bezorgpogingen. Door het kortere Nederlandse trackrecord en beperktere out-of-home- en retouraanbod is het verstandig om eerst met een representatief deel van je zendingen te testen.",
    introTitle: "Wanneer past GOFO bij je webshop?",
    introEyebrow: "Een nieuwe keuze op de pakketmarkt",
    intro: [
      "GOFO is sinds 2024 actief in Nederland. De vervoerder werkt vanuit een centraal sorteercentrum in Amsterdam en distributielocaties in Boxtel en de regio Rotterdam. In maart 2026 meldde GOFO volledige landelijke dekking.",
      "De propositie richt zich sterk op e-commerce: technologie voor routeoptimalisatie, tracking en een concurrerend tarief. Dat maakt GOFO interessant om mee te nemen in een vervoerdersvergelijking, maar niet automatisch de beste keuze voor iedere webshop.",
      "Kijk daarom naar je eigen bestemmingen, pakketprofiel, gewenste bezorgopties, retourproces en klantverwachtingen. De prestaties met jouw zendingen zijn belangrijker dan één algemeen oordeel over een vervoerder.",
    ],
    sections: [
      {
        id: "sterke-punten",
        eyebrow: "Wat GOFO onderscheidt",
        title: "Waar GOFO sterk in kan zijn",
        items: [
          {
            title: "Concurrerende tarieven",
            text: "GOFO positioneert zich als prijsgerichte e-commercevervoerder. Vergelijk altijd het complete tarief inclusief pickup, afwijkende formaten, retouren en eventuele toeslagen.",
          },
          {
            title: "Landelijke dekking",
            text: "GOFO meldt sinds maart 2026 volledige dekking in Nederland vanuit locaties in Amsterdam, Boxtel en de regio Rotterdam.",
          },
          {
            title: "Drie bezorgpogingen",
            text: "Voor Nederlandse zendingen vermeldt GOFO drie gratis bezorgpogingen. Dat kan het aantal retouren na een gemiste levering beperken.",
          },
          {
            title: "E-commercefocus",
            text: "De vervoerder richt zich op pakketbezorging voor online retailers en noemt onder meer realtime tracking en datagedreven routeplanning.",
          },
        ],
      },
      {
        id: "aandachtspunten",
        eyebrow: "Voor je overstapt",
        title: "Waar je rekening mee moet houden",
        paragraphs: [
          "GOFO heeft in Nederland een korter trackrecord dan PostNL en DHL. Daardoor is er minder openbare historische informatie over prestaties tijdens piekdrukte, schade, first-time-right en klanttevredenheid.",
          "Ook de consumentenopties zijn nog beperkter. GOFO vermeldt momenteel dat doorsturen naar een afhaalpunt en een consumentenretourservice niet beschikbaar zijn. Controleer de actuele voorwaarden als pakketpunten of een eenvoudig retourproces belangrijk zijn voor je klanten.",
          "Pickupvoorwaarden zijn contract- en volumespecifiek. Vraag daarom naar ophaaldagen, tijdvakken, minimumvolumes en kosten voor jouw locatie, in plaats van uit te gaan van één algemene grens.",
        ],
      },
      {
        id: "testen",
        eyebrow: "Praktische aanpak",
        title: "Test GOFO gecontroleerd naast een bestaande vervoerder",
        steps: [
          "Selecteer een representatieve groep zendingen met je gebruikelijke pakketformaten en bestemmingen.",
          "Meet bezorgsnelheid, geslaagde eerste afleveringen, schade, trackingkwaliteit en klantvragen.",
          "Vergelijk de totale kosten, inclusief pickup, toeslagen, retouren en extra klantenservice.",
          "Schaal pas op wanneer de resultaten over meerdere weken bij je serviceniveau passen.",
        ],
      },
    ],
    sendwise:
      "Via Sendwise kun je GOFO naast andere vervoerders vanuit één verzendomgeving gebruiken. We helpen je bepalen voor welke zendingen GOFO kansrijk is en hoe je een test opzet zonder je bestaande verzendproces in één keer om te gooien.",
    summary:
      "GOFO is een interessante, prijsgerichte nieuwkomer met landelijke dekking en drie bezorgpogingen. Het kortere trackrecord en de huidige beperkingen rond afhaalpunten en retouren vragen wel om een gefaseerde test op basis van je eigen zendingen.",
    faqs: [
      { question: "Heeft GOFO landelijke dekking in Nederland?", answer: "GOFO meldt sinds maart 2026 volledige landelijke dekking vanuit locaties in Amsterdam, Boxtel en de regio Rotterdam." },
      { question: "Hoeveel bezorgpogingen doet GOFO?", answer: "GOFO vermeldt voor Nederlandse zendingen drie gratis bezorgpogingen. Controleer voor gebruik altijd de actuele productvoorwaarden." },
      { question: "Kan een GOFO-pakket naar een afhaalpunt?", answer: "Volgens de huidige consumenteninformatie van GOFO kan een zending nog niet naar een afhaalpunt worden doorgestuurd." },
      { question: "Hoe test je GOFO voor je webshop?", answer: "Begin met een representatief deel van je volume en meet bezorgsnelheid, first-time-right, schade, tracking, klantvragen en totale kosten." },
    ],
    sources: [
      { label: "GOFO: landelijke dekking in Nederland", href: "https://www.gofo.com/nl/gofo-debuut-nederland-webwinkel-vakdagen-2026/" },
      { label: "GOFO: uitbreiding van het Nederlandse netwerk", href: "https://www.gofo.com/nl/gofo-uitbreiding-netwerk-nieuwe-sorteercentra/" },
      { label: "GOFO: Nederlandse service en bezorgvoorwaarden", href: "https://www.gofo.com/nl/" },
    ],
    about: ["GOFO", "Webshop", "Pakketvervoerder", "Zakelijk verzenden", "Verzendsoftware"],
    breadcrumb: "GOFO voor webshops",
  },

  "/kennisbank/verzenden-naar-duitsland": {
    title: "Wat is de beste vervoerder om naar Duitsland te verzenden?",
    seoTitle: "Pakket verzenden naar Duitsland: welke vervoerder? | Sendwise",
    description:
      "Pakket verzenden naar Duitsland? Lees waarom DHL vaak een sterke startkeuze is en vergelijk netwerk, checkoutvoorkeuren, kosten en retouren.",
    excerpt:
      "DHL is voor veel webshops een sterke keuze voor Duitsland. Bekijk welke factoren je naast herkenbaarheid en netwerk nog moet vergelijken.",
    type: "Blog",
    category: "Internationaal verzenden",
    readTime: "± 6 min",
    publishedTime: "2026-08-18",
    image: "/kennisbank-dhl-bezorger.jpg",
    imageAlt: "DHL-bezorger met pakket bij een elektrische bestelbus",
    quickAnswer:
      "DHL Paket is voor veel webshops een sterke eerste keuze voor verzending naar Duitsland door de lokale bekendheid en het zeer dichte netwerk van filialen, pakketpunten en Packstations. De beste keuze blijft afhankelijk van je product, formaat, levertijd, retourproces en totale tarief. Vergelijk DHL daarom met minstens één alternatief op echte orderdata.",
    introTitle: "Waarom Duitsland om een lokale verzendkeuze vraagt",
    introEyebrow: "Verzenden naar Duitsland",
    intro: [
      "Duitsland is een logische groeimarkt voor Nederlandse webshops, maar Duitse klanten hebben eigen verwachtingen rond bezorging en retouren. Een bekende lokale bezorgoptie kan vertrouwen geven in de checkout.",
      "DHL beschikt in Duitsland over een uitzonderlijk dicht netwerk. DHL noemt ongeveer 41.000 aannamepunten en 18.500 Packstations en Poststations. Dat maakt thuisbezorging en out-of-homebezorging breed beschikbaar.",
      "Dat netwerk maakt DHL een sterke startkeuze, maar niet per definitie voor elke zending. Een andere vervoerder kan gunstiger zijn voor expresslevering, zware pakketten, specifieke regio's of jouw contracttarief.",
    ],
    sections: [
      {
        id: "waarom-dhl",
        eyebrow: "Sterke lokale positie",
        title: "Waarom DHL vaak goed aansluit op Duitsland",
        items: [
          { title: "Herkenbare bezorgoptie", text: "DHL is diep verankerd in de Duitse consumentenmarkt. Een vertrouwde bezorgnaam kan onzekerheid bij het afrekenen verlagen." },
          { title: "Dicht out-of-home-netwerk", text: "Met tienduizenden filialen, pakketpunten en Packstations kunnen ontvangers een passende afhaallocatie kiezen." },
          { title: "Bezorgvoorkeuren", text: "Afhankelijk van de dienst kunnen ontvangers een afleverdag, veilige plek, buur of Packstation instellen." },
          { title: "Geschikt voor groei", text: "Een lokaal schaalbaar netwerk is praktisch wanneer Duitsland van incidentele bestemming naar een belangrijke afzetmarkt groeit." },
        ],
      },
      {
        id: "vergelijken",
        eyebrow: "Niet alleen het logo telt",
        title: "Vergelijk deze factoren voor je beslist",
        paragraphs: [
          "Vergelijk het basistarief samen met brandstof-, formaat-, gewicht- en piektoeslagen. Neem ook retourtarieven en de kosten van een pickup mee.",
          "Controleer welke bezorgopties daadwerkelijk beschikbaar zijn binnen de gekozen dienst. Niet iedere zakelijke dienst ondersteunt dezelfde voorkeuren, servicepunten of aflevermomenten.",
          "Meet na de start de bezorgsnelheid, first-time-right, schade en het aantal vragen aan je klantenservice. Een vervoerder die op papier goedkoop is, kan door extra servicewerk toch duurder uitvallen.",
        ],
      },
      {
        id: "praktisch",
        eyebrow: "Van Nederland naar Duitsland",
        title: "Praktisch verzenden via Sendwise",
        steps: [
          "Kies per order de passende Duitse DHL-dienst en controleer adres, gewicht en pakketmaat.",
          "Maak het label vanuit dezelfde ordergegevens als je binnenlandse zendingen.",
          "Lever aan volgens je afgesproken DHL- of Sendwise-pickup, of bij een geschikt Nederlands servicepunt.",
          "Maak retourinstructies en de gekozen vervoerder vóór aankoop duidelijk voor Duitse klanten.",
        ],
      },
    ],
    sendwise:
      "Sendwise brengt je Duitse zendingen samen met je andere vervoerders in één platform. We helpen je de passende DHL-dienst te kiezen, tarieven op totaalniveau te vergelijken en je pickup- en retourproces praktisch in te richten.",
    summary:
      "DHL is door de sterke lokale bekendheid en het dichte netwerk voor veel webshops een logische eerste keuze voor Duitsland. Valideer die keuze wel met je eigen pakketprofiel, retourbehoefte, service-eisen en totale kosten.",
    faqs: [
      { question: "Welke vervoerder is het beste voor Duitsland?", answer: "DHL is voor veel webshops een sterke eerste keuze door de lokale bekendheid en het dichte netwerk. De beste keuze hangt af van je pakket, service, retourproces en totale kosten." },
      { question: "Waarom is een Packstation belangrijk?", answer: "Packstations geven ontvangers een 24/7 beschikbare afleveroptie. Controleer wel of jouw gekozen verzenddienst bezorging naar deze locaties ondersteunt." },
      { question: "Moet ik invoerrechten betalen voor Duitsland?", answer: "Voor goederen die zich in het vrije verkeer van de EU bevinden, is normaal geen douaneaangifte nodig voor verzending van Nederland naar Duitsland. Voor bijzondere goederen en accijnsproducten kunnen andere regels gelden." },
      { question: "Kan ik Duitse retouren via Sendwise regelen?", answer: "Ja, Sendwise kan helpen het retourproces voor Duitse klanten in te richten. De beschikbare dienst en kosten hangen af van je gekozen vervoerder en verzendprofiel." },
    ],
    sources: [
      { label: "DHL Duitsland: bezorgvoorkeuren en netwerk", href: "https://www.dhl.de/en/privatkunden/wunschzustellung.html" },
      { label: "DHL Duitsland: informatie voor zakelijke verzenders", href: "https://www.dhl.de/de/geschaeftskunden/paket/versandsoftware/dhl-wunschzustellung.html" },
      { label: "DHL Duitsland: pakketten verzenden", href: "https://www.dhl.de/de/privatkunden/pakete-versenden.html" },
    ],
    about: ["Duitsland", "DHL", "Internationaal verzenden", "Webshop", "Pakketdienst"],
    breadcrumb: "Verzenden naar Duitsland",
  },

  "/kennisbank/verzenden-naar-belgie": {
    title: "Wat is de beste vervoerder om naar België te verzenden?",
    seoTitle: "Pakket verzenden naar België: PostNL, bpost of DHL? | Sendwise",
    description:
      "Pakket verzenden naar België? Vergelijk bpost, PostNL en DHL op herkenbaarheid, afhaalnetwerk, pickup, prijs en aansluiting op je webshop.",
    excerpt:
      "Vergelijk bpost, PostNL en DHL voor Belgische zendingen en kies op basis van klantvoorkeur, netwerk, kosten en je bestaande proces.",
    type: "Blog",
    category: "Internationaal verzenden",
    readTime: "± 6 min",
    publishedTime: "2026-08-18",
    image: "/kennisbank-belgie-bpost.jpg",
    imageAlt: "bpost-bezorger met een pakket bij een woning",
    quickAnswer:
      "bpost is vaak aantrekkelijk door de lokale herkenbaarheid en het uitgebreide Belgische netwerk. PostNL kan praktisch zijn wanneer je die vervoerder al in Nederland gebruikt. DHL is interessant als je één Beneluxproces wilt, waarbij bpost in België de last mile van veel DHL-zendingen verzorgt. De beste keuze hangt af van prijs, pakketprofiel, bezorgopties en pickup.",
    introTitle: "Drie sterke opties voor Belgische zendingen",
    introEyebrow: "Verzenden naar België",
    intro: [
      "België is dichtbij, maar de lokale vervoerdersmarkt en klantverwachtingen verschillen van Nederland. Herkenbaarheid, taal, afhaalpunten en retourgemak spelen mee in de bezorgervaring.",
      "Via Sendwise kun je onder meer PostNL, bpost en DHL inzetten voor Belgische bestemmingen. Er is geen universele winnaar: de juiste keuze hangt samen met je huidige vervoerder, contracttarieven en de regio's waar je klanten wonen.",
      "bpost noemt duizenden afhaalpunten en pakketautomaten in België. DHL eCommerce en bpost werken bovendien samen als ‘Dé Benelux Bezorgers’: bpost verzorgt de last mile van relevante DHL-zendingen in België en DHL die van bpost-zendingen in Nederland.",
    ],
    sections: [
      {
        id: "vervoerders",
        eyebrow: "De belangrijkste opties",
        title: "PostNL, bpost en DHL vergeleken",
        items: [
          { title: "bpost", text: "De Belgische nationale postdienst is herkenbaar voor lokale consumenten en heeft een uitgebreid netwerk van afhaalpunten en pakketautomaten." },
          { title: "PostNL", text: "Praktisch wanneer je in Nederland al met PostNL werkt en je labels, pickup en tracking zoveel mogelijk op dezelfde manier wilt organiseren." },
          { title: "DHL eCommerce", text: "Interessant voor een bredere Beneluxstrategie. Via de samenwerking met bpost wordt de Belgische last mile lokaal uitgevoerd voor de betreffende dienst." },
          { title: "Combinatie", text: "Bij voldoende volume kan een combinatie zinvol zijn: bijvoorbeeld een standaardvervoerder en een alternatief voor specifieke formaten, regio's of piekdrukte." },
        ],
      },
      {
        id: "keuzecriteria",
        eyebrow: "Kies op echte orderdata",
        title: "Welke factoren bepalen je keuze?",
        paragraphs: [
          "Vergelijk niet alleen het labeltarief, maar ook pickupkosten, brandstoftoeslagen, retouren, formaatlimieten en de kosten van mislukte bezorgingen.",
          "Bekijk waar je Belgische klanten wonen en welke bezorgvorm zij kiezen. Een dicht pakketpuntennetwerk kan vooral in stedelijke gebieden en bij klanten die niet thuis zijn belangrijk zijn.",
          "Let daarnaast op tracking in de juiste taal, de beloofde levertijd en hoe eenvoudig een klant een bezorgvoorkeur kan wijzigen.",
        ],
      },
      {
        id: "aanleveren",
        eyebrow: "Pickup en inleveren",
        title: "Zo organiseer je de aanlevering vanuit Nederland",
        paragraphs: [
          "PostNL- en DHL-zendingen kunnen afhankelijk van de dienst via een zakelijke pickup of geschikt Nederlands servicepunt worden aangeleverd. Voor bpost is rechtstreekse aanlevering vanuit Nederland niet overal beschikbaar.",
          "Een Sendwise-pickup kan verschillende vervoerdersstromen combineren wanneer volume en locatie daarvoor geschikt zijn. Laat vooraf vastleggen welke zendingen meekunnen, op welke dagen en binnen welk tijdvak.",
        ],
      },
    ],
    sendwise:
      "Sendwise biedt meerdere vervoerders voor België vanuit één omgeving. We vergelijken je volumes, formaten, bestemmingen en huidige pickup en helpen een keuze maken die operationeel past én voor Belgische klanten herkenbaar is.",
    summary:
      "bpost is sterk door lokale herkenbaarheid en een breed Belgisch netwerk, PostNL sluit vaak goed aan op een bestaand Nederlands proces en DHL is praktisch voor een Beneluxstrategie. Vergelijk de totale kosten en service met je eigen orders.",
    faqs: [
      { question: "Welke vervoerder is het beste voor België?", answer: "bpost, PostNL en DHL zijn alle drie bruikbare opties. bpost biedt lokale herkenbaarheid, PostNL procescontinuïteit en DHL een brede Beneluxaanpak." },
      { question: "Bezorgt DHL zelf in België?", answer: "Voor relevante DHL eCommerce-zendingen werkt DHL in België samen met bpost, dat de last mile verzorgt onder de samenwerking ‘Dé Benelux Bezorgers’." },
      { question: "Moet ik douanedocumenten gebruiken voor België?", answer: "Voor goederen in het vrije verkeer van de EU is normaal geen douaneaangifte nodig tussen Nederland en België. Voor bijzondere goederen kunnen aanvullende regels gelden." },
      { question: "Kan bpost in Nederland pakketten ophalen?", answer: "De mogelijkheden hangen af van de gekozen dienst en overeenkomst. Via Sendwise kan een gecombineerde pickup mogelijk zijn, afhankelijk van volume en locatie." },
    ],
    sources: [
      { label: "bpost: afhaalpunten, pakketautomaten en bezorgvoorkeuren", href: "https://www.bpost.be/en/pick-points-bbox-lockers-and-mypreferences" },
      { label: "bpost: zakelijke verzendopties", href: "https://www.bpost.be/en/business-parcels-send/send-options" },
      { label: "DHL eCommerce: samenwerking met bpost", href: "https://www.dhlecommerce.nl/nl/zakelijk/de-benelux-bezorgers" },
      { label: "PostNL: pakket versturen naar België", href: "https://www.postnl.nl/versturen/pakket-versturen/pakket-buitenland/belgie/" },
    ],
    about: ["België", "bpost", "PostNL", "DHL", "Internationaal verzenden"],
    breadcrumb: "Verzenden naar België",
  },

  "/kennisbank/internationaal-verzenden": {
    title: "Wat is de beste vervoerder voor internationaal verzenden?",
    seoTitle: "Internationaal verzenden: welke vervoerder kies je? | Sendwise",
    description:
      "Welke vervoerder kies je voor internationaal verzenden? Vergelijk FedEx en alternatieven op dekking, douane, levertijd, retouren en totale kosten.",
    excerpt:
      "FedEx is een sterke optie buiten de Benelux, maar de beste internationale vervoerder verschilt per land, product en gewenste levertijd.",
    type: "Blog",
    category: "Internationaal verzenden",
    readTime: "± 7 min",
    publishedTime: "2026-08-18",
    image: "/kennisbank-internationaal-verzenden.jpg",
    imageAlt: "Zeecontainers voor internationale pakketlogistiek",
    quickAnswer:
      "FedEx is een sterke kandidaat voor webshops die wereldwijd verzenden door de brede internationale dekking, verschillende snelheidsopties en ondersteuning bij douaneprocessen. Binnen Europa of voor specifieke landen kan een lokale of Europese vervoerder gunstiger zijn. Kies daarom per bestemming, levertijd, pakketwaarde en retourbehoefte.",
    introTitle: "Internationaal verzenden vraagt om keuzes per bestemming",
    introEyebrow: "Voorbij de Benelux",
    intro: [
      "Zodra je buiten Nederland en België verkoopt, worden verschillen tussen bestemmingen groter. Levertijden, lokale last-milepartners, douanedocumenten en retourkosten kunnen per land sterk uiteenlopen.",
      "FedEx biedt internationale diensten naar veel landen en gebieden en combineert transport met tracking en douanehulpmiddelen. Dat maakt de vervoerder vooral interessant voor webshops die meerdere werelddelen bedienen of een voorspelbare expressoptie nodig hebben.",
      "Een wereldwijd netwerk is niet altijd de goedkoopste oplossing voor iedere order. Voor een buurland of standaardzending binnen de EU kan een regionale pakketdienst beter aansluiten.",
    ],
    sections: [
      {
        id: "waarom-fedex",
        eyebrow: "Wereldwijde dekking",
        title: "Waarom FedEx interessant kan zijn",
        items: [
          { title: "Meerdere internationale diensten", text: "Kies afhankelijk van bestemming en urgentie uit snelle expressdiensten en voordeligere internationale opties." },
          { title: "Douanehulpmiddelen", text: "FedEx biedt informatie en hulpmiddelen voor handelsdocumenten, goederencodes, invoerheffingen en inklaring." },
          { title: "Tracking over landsgrenzen", text: "Eén trackingketen geeft webshop en klant inzicht tijdens internationaal transport en overdracht." },
          { title: "Retourmogelijkheden", text: "Internationale retourdiensten zijn beschikbaar voor veel routes, maar voorwaarden en tarieven verschillen per land en dienst." },
        ],
      },
      {
        id: "douane",
        eyebrow: "EU en niet-EU",
        title: "Wanneer krijg je met douane te maken?",
        paragraphs: [
          "Voor goederen die zich in het vrije verkeer van de Europese Unie bevinden, is bij verzending tussen EU-landen normaal geen douaneaangifte nodig. Btw-, accijns- en productregels kunnen nog wel relevant zijn.",
          "Bij verzending buiten de EU zijn meestal een handelsfactuur, een juiste goederenomschrijving, waarde, oorsprong en HS-code nodig. Onvolledige of tegenstrijdige gegevens kunnen vertraging en extra kosten veroorzaken.",
          "Leg vooraf vast wie invoerrechten en belastingen betaalt. Een onverwachte rekening voor de ontvanger kan tot weigering, retour en klantvragen leiden.",
        ],
      },
      {
        id: "selectie",
        eyebrow: "Maak een verzendmatrix",
        title: "Kies niet één vervoerder voor de hele wereld",
        steps: [
          "Groepeer orders op land, pakketmaat, gewicht, waarde en gewenste levertijd.",
          "Vergelijk per groep minimaal twee diensten op totaalprijs, dekking en retourmogelijkheden.",
          "Test de belangrijkste routes en meet werkelijke doorlooptijd, schade en douanevertraging.",
          "Leg per bestemming een standaarddienst en een alternatief vast voor piekdrukte of uitzonderingen.",
        ],
      },
    ],
    sendwise:
      "Met Sendwise beheer je internationale labels en verschillende vervoerders centraal. We helpen je een verzendmatrix per bestemming opbouwen, inclusief aanlevering, tracking en retouren, zodat je niet voor ieder land een los proces hoeft te onderhouden.",
    summary:
      "FedEx is door het wereldwijde netwerk en de douaneondersteuning een sterke optie voor internationale e-commerce. Combineer die kracht met een vergelijking per route: binnen Europa of voor specifieke pakketprofielen kan een andere vervoerder beter passen.",
    faqs: [
      { question: "Welke vervoerder is het beste voor internationaal verzenden?", answer: "Dat verschilt per bestemming, pakket en levertijd. FedEx is een sterke wereldwijde optie; regionale vervoerders kunnen voor specifieke landen voordeliger of herkenbaarder zijn." },
      { question: "Heb ik binnen de EU douanedocumenten nodig?", answer: "Voor goederen in het vrije verkeer van de EU is normaal geen douaneaangifte nodig tussen EU-landen. Controleer wel product-, btw- en accijnsregels." },
      { question: "Welke gegevens zijn nodig buiten de EU?", answer: "Meestal zijn een handelsfactuur, duidelijke goederenomschrijving, waarde, oorsprong, HS-code en gegevens van afzender en ontvanger nodig." },
      { question: "Kan ik internationale retouren regelen?", answer: "Ja, voor veel landen zijn retourdiensten beschikbaar. Tarief, documentatie en beschikbaarheid verschillen per route en vervoerder." },
    ],
    sources: [
      { label: "FedEx: internationaal verzenden vanuit Nederland", href: "https://www.fedex.com/en-nl/shipping/international.html" },
      { label: "FedEx: douanehulpmiddelen", href: "https://www.fedex.com/en-nl/customs-tools.html" },
      { label: "FedEx: International Connect", href: "https://www.fedex.com/en-nl/shipping/international/international-connect.html" },
      { label: "Europese Unie: douaneregels voor goederen", href: "https://europa.eu/youreurope/business/selling-in-eu/selling-goods-services/selling-products-eu/index_en.htm" },
    ],
    about: ["Internationaal verzenden", "FedEx", "Douane", "Webshop", "Retouren"],
    breadcrumb: "Internationaal verzenden",
  },

  "/kennisbank/gratis-verzending-webshop": {
    title: "Gratis verzending: wel of niet doen voor je webshop?",
    seoTitle: "Gratis verzending voor je webshop: wel of niet? | Sendwise",
    description:
      "Is gratis verzending slim voor je webshop? Vergelijk volledige gratis verzending, een drempelbedrag en doorberekenen op conversie, orderwaarde en marge.",
    excerpt:
      "Gratis verzending kan conversie verhogen, maar kost marge. Kies bewust tussen volledig gratis, een drempelbedrag of duidelijke verzendkosten.",
    type: "Blog",
    category: "Verzendstrategie",
    readTime: "± 7 min",
    publishedTime: "2026-08-18",
    image: "/kennisbank-gratis-verzending.jpg",
    imageAlt: "Bezorger overhandigt een pakket aan een klant",
    imagePosition: "object-center",
    quickAnswer:
      "Gratis verzending is vooral verstandig wanneer je marge, orderwaarde en herhaalaankopen de kosten kunnen dragen. Voor veel webshops is gratis verzending vanaf een drempel een bruikbare middenweg. Welke strategie je ook kiest: toon verzendkosten vroeg en duidelijk, want onverwachte extra kosten zijn een belangrijke reden voor afhaken.",
    introTitle: "Gratis verzending is geen gratis kostenpost",
    introEyebrow: "Conversie versus marge",
    intro: [
      "Verzendkosten hebben veel invloed op het aankoopbesluit. Baymard rapporteert een gemiddelde winkelwagenverlating van 70,19 procent. In hun onderzoek noemt 39 procent van de respondenten extra kosten zoals verzending, belasting en fees als reden om een aankoop af te breken.",
      "Dat betekent niet dat iedere webshop alle verzending gratis moet maken. De kosten verdwijnen niet: je verwerkt ze in de productprijs, accepteert een lagere marge of verdient ze terug via een hogere orderwaarde en meer herhaalaankopen.",
      "De beste strategie is daarom een rekensom én een experiment. Kijk naar je brutomarge, gemiddelde orderwaarde, retourpercentage, concurrentie en wat klanten bij jouw productcategorie verwachten.",
    ],
    sections: [
      {
        id: "strategieen",
        eyebrow: "Vier gangbare modellen",
        title: "Welke verzendkostenstrategie past bij je webshop?",
        items: [
          { title: "Volledig gratis", text: "Verlaagt de zichtbare drempel, maar drukt op iedere order. Past vooral bij voldoende marge of een bewust groeimodel." },
          { title: "Gratis vanaf een bedrag", text: "Kan klanten stimuleren om een extra product toe te voegen en houdt gratis verzending buiten bereik van kleine orders." },
          { title: "Altijd doorberekenen", text: "Beschermt de marge, mits het bedrag vroeg zichtbaar is en in verhouding staat tot productprijs en marktverwachting." },
          { title: "Gerichte actie", text: "Gebruik gratis verzending tijdelijk, bij een eerste bestelling of voor een specifieke klantgroep en meet het effect apart." },
        ],
      },
      {
        id: "berekenen",
        eyebrow: "Kijk naar bijdrage per order",
        title: "Bereken wat gratis verzending werkelijk kost",
        paragraphs: [
          "Gebruik niet alleen het labeltarief. Tel verpakkingsmateriaal, pick-en-pack, pickup, toeslagen, betaalde retouren en klantenservice mee in je werkelijke fulfilmentkosten.",
          "Bereken vervolgens hoeveel extra orders of hoeveel hogere gemiddelde orderwaarde nodig is om de lagere marge terug te verdienen. Neem het retourpercentage mee: bij productcategorieën met veel retouren kunnen de logistieke kosten twee kanten op lopen.",
          "Test een wijziging gedurende een representatieve periode en vergelijk conversie, gemiddelde orderwaarde, bijdrage per order en retourpercentage. Een hogere conversie is pas winstgevend wanneer de totale bijdrage ook verbetert.",
        ],
      },
      {
        id: "communicatie",
        eyebrow: "Voorkom verrassingen",
        title: "Maak voorwaarden vroeg zichtbaar",
        steps: [
          "Toon op product- of winkelwagenpagina wat verzending kost en wanneer deze gratis is.",
          "Laat in de winkelwagen zien hoeveel nog ontbreekt tot de gratis-verzenddrempel.",
          "Vermeld uitzonderingen voor grote, zware of internationale zendingen vóór de checkout.",
          "Leg in je retourvoorwaarden uit wat er met verzendkosten gebeurt bij een volledige of gedeeltelijke retour.",
        ],
      },
    ],
    sendwise:
      "Sendwise geeft inzicht in je verzendtarieven en helpt de operationele kosten per verzendprofiel in kaart te brengen. Daarmee kun je een gratis-verzendstrategie baseren op je eigen cijfers, niet op een algemene vuistregel.",
    summary:
      "Gratis verzending kan conversie ondersteunen, maar is alleen gezond wanneer de extra omzet de logistieke kosten compenseert. Een helder drempelbedrag is vaak een bruikbare middenweg. Communiceer kosten in ieder geval vroeg en test op bijdrage per order.",
    faqs: [
      { question: "Verhoogt gratis verzending de conversie?", answer: "Gratis verzending kan aankoopfrictie verlagen, maar het effect verschilt per webshop. Meet naast conversie ook marge, gemiddelde orderwaarde en retourkosten." },
      { question: "Wat is beter: gratis verzending of korting?", answer: "Dat hangt af van je doelgroep en marge. Test beide proposities met dezelfde looptijd en beoordeel de bijdrage per bezoeker en per order." },
      { question: "Wanneer moet ik verzendkosten tonen?", answer: "Zo vroeg mogelijk, idealiter al op de productpagina of in de winkelwagen. Voorkom dat de klant pas in de laatste checkoutstap een onverwacht bedrag ziet." },
      { question: "Is een drempelbedrag altijd beter?", answer: "Nee. Een drempel werkt alleen als deze haalbaar voelt en de extra marge voldoende is om de verzendkosten te dragen." },
    ],
    sources: [
      { label: "Baymard Institute: cart abandonment en redenen", href: "https://baymard.com/learn/reduce-cart-abandonment" },
      { label: "Baymard Institute: verzendkosten duidelijk communiceren", href: "https://baymard.com/blog/avoid-banners-only-free-shipping" },
      { label: "Baymard Institute: checkout usability", href: "https://baymard.com/blog/ecommerce-checkout-usability-report-and-benchmark" },
    ],
    about: ["Gratis verzending", "Verzendkosten", "Conversie", "Webshop", "Orderwaarde"],
    breadcrumb: "Gratis verzending voor webshops",
  },

  "/kennisbank/verzendkosten-drempelbedrag": {
    title: "Verzendkosten drempelbedrag: hoe bepaal je de juiste grens?",
    seoTitle: "Drempelbedrag gratis verzending berekenen | Sendwise",
    description:
      "Bereken een drempelbedrag voor gratis verzending met orderwaarde, verzendkosten en contributiemarge. Inclusief formule, voorbeeld en testplan.",
    excerpt:
      "Bereken een realistische gratis-verzenddrempel en test of deze je orderwaarde verhoogt zonder onnodig marge weg te geven.",
    type: "Handleiding",
    category: "Verzendstrategie",
    readTime: "± 7 min",
    publishedTime: "2026-08-18",
    image: "/kennisbank-drempelbedrag.jpg",
    imageAlt: "Grote hoeveelheid pakketten als illustratie van orderwaarde en verzendkosten",
    quickAnswer:
      "Een praktisch startpunt is: gemiddelde orderwaarde + (gemiddelde verzendkosten ÷ contributiemarge). Bij €35 orderwaarde, €5 verzendkosten en 40% marge is dat €47,50. Dit is geen universele waarheid maar een eerste testwaarde; rond af naar een logisch bedrag en meet orderwaarde, conversie en bijdrage per order.",
    introTitle: "Een goede drempel moet haalbaar én rendabel zijn",
    introEyebrow: "Gratis verzending vanaf een bedrag",
    intro: [
      "Een te lage gratis-verzenddrempel geeft korting op orders die klanten toch al zouden plaatsen. Een te hoge drempel voelt onbereikbaar en verandert nauwelijks koopgedrag.",
      "De juiste grens ligt meestal iets boven je huidige gemiddelde orderwaarde, maar alleen zover dat de extra contributiemarge de verzendkosten kan compenseren. Productprijzen en koopcombinaties bepalen of klanten de stap ook praktisch kunnen maken.",
      "Gebruik historische orderdata als startpunt en behandel de uitkomst als hypothese. Alleen een test laat zien of jouw klanten daadwerkelijk extra besteden.",
    ],
    sections: [
      {
        id: "formule",
        eyebrow: "Vereenvoudigd startpunt",
        title: "De basisrekensom",
        steps: [
          "Bereken de gemiddelde volledige verzendkosten per order, inclusief relevante toeslagen en handling.",
          "Bepaal je contributiemarge: het percentage van extra omzet dat na variabele product- en betaalkosten overblijft.",
          "Deel de gemiddelde verzendkosten door de contributiemarge. Bij €5 en 40% is dat €12,50 extra benodigde omzet.",
          "Tel dit bij je gemiddelde orderwaarde op. Bij €35 kom je uit op €47,50; test bijvoorbeeld €47,50 of €49.",
        ],
      },
      {
        id: "nuance",
        eyebrow: "Niet iedere order is gemiddeld",
        title: "Verfijn de uitkomst met je assortiment",
        paragraphs: [
          "Controleer welke producten klanten realistisch kunnen toevoegen. Als je gemiddelde artikelprijs €30 is, kan een verschil van €12,50 alsnog een volledige extra aankoop vereisen.",
          "Segmenteer waar nodig op land, pakketformaat of productcategorie. Internationale en zware zendingen kunnen zoveel duurder zijn dat één universele drempel de marge onvoldoende beschermt.",
          "Neem retouren mee. Bij een hoog retourpercentage moet de extra bijdrage ook de verwachte retourkosten en waardevermindering kunnen dragen.",
        ],
      },
      {
        id: "testen",
        eyebrow: "Meet het netto-effect",
        title: "Zo test je het drempelbedrag",
        items: [
          { title: "Conversie", text: "Daalt het percentage bezoekers dat bestelt, of compenseert een hogere orderwaarde dit ruimschoots?" },
          { title: "Gemiddelde orderwaarde", text: "Met hoeveel stijgt de orderwaarde en welke producten worden extra toegevoegd?" },
          { title: "Bijdrage per order", text: "Blijft na productkosten, verzending, betaalfee en retouren daadwerkelijk meer over?" },
          { title: "Drempelbereik", text: "Welk percentage orders valt net onder, net boven of ver boven de gekozen grens?" },
        ],
      },
    ],
    sendwise:
      "Sendwise helpt je gemiddelde verzendkosten per profiel inzichtelijk te maken. Daarmee kun je verschillende drempels voor Nederland, buitenland of afwijkende pakkettypen onderbouwen en voorkom je dat één grens onbedoeld verlies oplevert.",
    summary:
      "Start met gemiddelde orderwaarde + (verzendkosten ÷ contributiemarge), rond af naar een logisch bedrag en test. Beoordeel niet alleen conversie en orderwaarde, maar vooral de bijdrage na verzending en retouren.",
    faqs: [
      { question: "Hoe bereken je een drempel voor gratis verzending?", answer: "Een praktisch startpunt is gemiddelde orderwaarde + (gemiddelde verzendkosten ÷ contributiemarge). Test de uitkomst altijd met echte orders." },
      { question: "Moet de drempel boven de gemiddelde orderwaarde liggen?", answer: "Meestal wel, omdat de drempel extra besteding moet stimuleren. Hij moet tegelijk haalbaar voelen binnen je assortiment." },
      { question: "Kan ik verschillende drempels per land gebruiken?", answer: "Ja. Omdat verzendkosten per bestemming verschillen, kunnen afzonderlijke drempels voor Nederland, België en andere landen financieel logischer zijn." },
      { question: "Welke cijfers moet ik tijdens de test meten?", answer: "Meet conversie, gemiddelde orderwaarde, contributiemarge, verzendkosten, retourpercentage en netto bijdrage per bezoeker en per order." },
    ],
    sources: [
      { label: "Baymard Institute: verzendvoorwaarden zichtbaar maken", href: "https://baymard.com/blog/avoid-banners-only-free-shipping" },
      { label: "Baymard Institute: redenen voor checkout abandonment", href: "https://baymard.com/learn/reduce-cart-abandonment" },
    ],
    about: ["Drempelbedrag", "Gratis verzending", "Orderwaarde", "Contributiemarge", "Webshop"],
    breadcrumb: "Drempelbedrag gratis verzending",
  },

  "/kennisbank/retourproces-optimaliseren": {
    title: "Retourproces optimaliseren: zo verlaag je retourkosten en verhoog je klanttevredenheid",
    seoTitle: "Retourproces optimaliseren: praktische stappen | Sendwise",
    description:
      "Optimaliseer het retourproces van je webshop met duidelijk beleid, een retourportaal, statusupdates en data. Verlaag kosten zonder klantvertrouwen te verliezen.",
    excerpt:
      "Maak retouren duidelijker en efficiënter met selfservice, statusupdates en data, terwijl je voldoet aan het herroepingsrecht.",
    type: "Handleiding",
    category: "Retouren",
    readTime: "± 8 min",
    publishedTime: "2026-08-18",
    image: "/kennisbank-retourproces.jpg",
    imageAlt: "Veel retourpakketten in een bestelbus",
    quickAnswer:
      "Een goed retourproces begint vóór de aankoop: maak termijn, kosten, uitzonderingen en terugbetaling duidelijk. Laat klanten retouren zelf aanmelden, geef statusupdates en meet retourredenen per product. Zo verlaag je handmatig servicewerk en voorkom je retouren zonder de klantervaring onnodig moeilijk te maken.",
    introTitle: "Retourgemak beïnvloedt de aankoop al vóór checkout",
    introEyebrow: "Vertrouwen na én voor de aankoop",
    intro: [
      "Klanten willen vooraf weten of een retour voorspelbaar en eerlijk verloopt. DHL rapporteert in zijn e-commercetrendonderzoek uit 2025 dat 79 procent van de ondervraagde shoppers afhaakt wanneer het retourproces niet aan de verwachting voldoet.",
      "Een soepel proces kan conversie en herhaalaankopen ondersteunen, maar iedere retour brengt kosten met zich mee: transport, verwerking, kwaliteitscontrole en soms waardevermindering.",
      "Optimaliseren betekent daarom niet dat je retouren zo moeilijk mogelijk maakt. Het doel is onnodige retouren voorkomen en de retouren die wel plaatsvinden snel, duidelijk en grotendeels geautomatiseerd verwerken.",
    ],
    sections: [
      {
        id: "basis",
        eyebrow: "De klantreis",
        title: "Wat een goed retourproces kenmerkt",
        items: [
          { title: "Vindbaar beleid", text: "Vermeld vóór aankoop de termijn, kosten, uitzonderingen, staat van het product en verwachte terugbetalingstijd." },
          { title: "Selfservice", text: "Laat klanten een retour aanmelden, reden kiezen en een label of QR-code ontvangen zonder handmatig e-mailverkeer." },
          { title: "Statusupdates", text: "Bevestig de aanmelding, ontvangst, controle en terugbetaling zodat de klant niet zelf om een update hoeft te vragen." },
          { title: "Redendata", text: "Koppel retourredenen aan product, maat, leverancier en campagne om structurele oorzaken te vinden." },
        ],
      },
      {
        id: "wetgeving",
        eyebrow: "Herroepingsrecht",
        title: "Houd rekening met de wettelijke basis",
        paragraphs: [
          "Bij koop op afstand heeft een consument doorgaans veertien dagen om de overeenkomst te herroepen, met wettelijke uitzonderingen voor bepaalde producten en diensten.",
          "Bij volledige herroeping moet de verkoper de ontvangen betalingen terugbetalen, inclusief de kosten van de standaardlevering. De consument kan de directe retourkosten dragen wanneer dit vooraf duidelijk is meegedeeld.",
          "Bij een deelretour is terugbetaling van de oorspronkelijke standaardlevering niet automatisch hetzelfde als bij volledige herroeping. Leg je voorwaarden helder vast en laat juridisch advies inwinnen bij uitzonderlijke producten of processen.",
        ],
      },
      {
        id: "optimaliseren",
        eyebrow: "Van data naar actie",
        title: "Verlaag retourkosten in vier stappen",
        steps: [
          "Analyseer de belangrijkste retourredenen per product en pak informatie-, maat- of kwaliteitsproblemen bij de bron aan.",
          "Automatiseer aanmelding, labelgeneratie, statusupdates en de koppeling met je orderadministratie.",
          "Stuur klanten naar de passende retourmethode op basis van land, formaat, waarde en reden.",
          "Meet doorlooptijd, kosten per retour, herverkoopbaarheid, klantvragen en herhaalaankopen.",
        ],
      },
    ],
    sendwise:
      "Met het Sendwise-retourportaal bied je een selfserviceproces in je eigen huisstijl. Retouraanmelding, labels en statusinformatie sluiten aan op je verzendproces, terwijl je retourredenen en vervoerdersstromen centraal houdt.",
    summary:
      "Maak retourvoorwaarden vooraf duidelijk, automatiseer de standaardstappen en gebruik retourredenen om problemen bij de bron op te lossen. Zo verlaag je service- en verwerkingskosten zonder onnodige frictie voor klanten.",
    faqs: [
      { question: "Hoe lang heeft een consument om een online aankoop te herroepen?", answer: "Doorgaans veertien dagen vanaf ontvangst, met wettelijke uitzonderingen voor bepaalde producten en diensten." },
      { question: "Moet ik de oorspronkelijke verzendkosten terugbetalen?", answer: "Bij volledige herroeping moet de standaardlevering worden terugbetaald. Extra kosten voor een duurdere gekozen levermethode hoeven doorgaans niet volledig te worden vergoed." },
      { question: "Mag de klant de retourkosten betalen?", answer: "Ja, de directe retourkosten kunnen voor de consument zijn wanneer dit vóór aankoop duidelijk is meegedeeld en geen uitzondering geldt." },
      { question: "Wat levert een retourportaal op?", answer: "Een retourportaal vermindert handmatige service, standaardiseert labels en statusupdates en verzamelt retourredenen voor verbetering." },
    ],
    sources: [
      { label: "DHL: E-Commerce Trends Report 2025", href: "https://www.dhl.com/global-en/microsites/ec/ecommerce-insights/insights/reports/2025-ecommerce-trends-report.html" },
      { label: "Nederlandse wet: Burgerlijk Wetboek 6, artikel 230r", href: "https://wetten.overheid.nl/BWBR0005289/2022-01-01/0/Boek6" },
      { label: "Europese Unie: retourneren en herroepingsrecht", href: "https://europa.eu/youreurope/citizens/consumers/shopping/returns/index_en.htm" },
      { label: "Baymard Institute: vindbaarheid van retourbeleid", href: "https://baymard.com/blog/current-state-ecommerce-product-page-ux" },
    ],
    about: ["Retourproces", "Retourportaal", "Herroepingsrecht", "Webshop", "Klanttevredenheid"],
    breadcrumb: "Retourproces optimaliseren",
  },

  "/kennisbank/internationaal-retourneren": {
    title: "Retourneren vanuit het buitenland: wat kost het en hoe richt je dit in?",
    seoTitle: "Internationaal retourneren: kosten en aanpak | Sendwise",
    description:
      "Internationaal retourneren inrichten? Vergelijk retourkosten, douane, lokale labels en consolidatie en maak per land een rendabele retourstrategie.",
    excerpt:
      "Internationale retourkosten verschillen sterk per route. Richt per land een helder proces in voor labels, douane, terugbetaling en verwerking.",
    type: "Handleiding",
    category: "Retouren",
    readTime: "± 7 min",
    publishedTime: "2026-08-18",
    image: "/kennisbank-internationaal-retour.jpg",
    imageAlt: "Pakket bij een voordeur als internationale retourzending",
    quickAnswer:
      "Internationale retourkosten hangen af van land, formaat, gewicht, snelheid, vervoerder en eventuele douaneafhandeling. Werk daarom niet met één vast bedrag voor alle landen. Bepaal per markt wie betaalt, welke retourdienst wordt gebruikt en of terugsturen economisch logisch is. Buiten de EU zijn correcte retour- en douanedocumenten extra belangrijk.",
    introTitle: "Een buitenlandse retour is geen omgekeerde standaardzending",
    introEyebrow: "Kosten, douane en klantervaring",
    intro: [
      "Een internationaal retourtraject is vaak duurder en minder voorspelbaar dan een binnenlandse retour. Afstanden zijn groter, lokale netwerken verschillen en buiten de EU kan opnieuw een douaneproces nodig zijn.",
      "Een algemeen bedrag zoals ‘vanaf €15’ is daardoor te grof. Een brievenbuszending uit België, een pakket uit Duitsland en een expressretour uit de Verenigde Staten hebben volledig andere kosten.",
      "Maak per land een bewuste afweging op basis van verkoopvolume, productwaarde, retourpercentage, herstelwaarde en klantbelofte.",
    ],
    sections: [
      {
        id: "kosten",
        eyebrow: "Maak de volledige som",
        title: "Waaruit internationale retourkosten bestaan",
        items: [
          { title: "Retourtransport", text: "Tarief op basis van herkomst, bestemming, gewicht, formaat, snelheid en lokale vervoerder." },
          { title: "Douane en heffingen", text: "Buiten de EU kunnen documentatie, inklaring en correcties kosten of vertraging veroorzaken." },
          { title: "Verwerking", text: "Ontvangst, controle, herverpakking, voorraadcorrectie en eventuele waardevermindering." },
          { title: "Klantenservice", text: "Onduidelijke instructies of tracking veroorzaken extra contact en langere doorlooptijd." },
        ],
      },
      {
        id: "douane",
        eyebrow: "Retour buiten de EU",
        title: "Voorkom dubbele invoerheffingen",
        paragraphs: [
          "Een retourzending van buiten de EU heeft nog steeds een juiste goederenomschrijving, waarde en reden van uitvoer nodig. Vermeld duidelijk dat het om retourgoederen gaat en volg de eisen van de gekozen vervoerder en douaneautoriteiten.",
          "Een ontbrekende of verkeerde handelsfactuur kan ertoe leiden dat de retour als nieuwe invoer wordt behandeld. Dat kan vertraging, opslag en onnodige heffingen opleveren.",
          "Bewaar de gegevens van de oorspronkelijke export en koppel deze waar nodig aan de retour. Vraag bij kostbare of gereguleerde goederen specialistisch douaneadvies.",
        ],
      },
      {
        id: "strategie",
        eyebrow: "Per land een beslisboom",
        title: "Kies de juiste retourroute",
        steps: [
          "Bepaal per land en productwaarde of fysiek retourneren economisch zinvol is.",
          "Leg vóór aankoop vast wie de retourkosten draagt en welke uitzonderingen gelden.",
          "Bied een lokaal bruikbaar label of duidelijke instructies in de taal van de klant.",
          "Meet kosten, doorlooptijd, douaneproblemen en herverkoopbaarheid per land.",
        ],
      },
    ],
    sendwise:
      "Sendwise helpt internationale retourstromen vanuit veel landen centraal te organiseren. Beschikbaarheid en tarieven verschillen per route; daarom brengen we per markt de passende vervoerder, documentatie en aanlevermethode in kaart.",
    summary:
      "Internationale retouren hebben geen universeel tarief. Maak per land een volledige kostenberekening, communiceer vooraf wie betaalt en zorg buiten de EU voor correcte retour- en douanedocumentatie.",
    faqs: [
      { question: "Wat kost retourneren vanuit het buitenland?", answer: "Dat verschilt sterk per land, gewicht, formaat, snelheid en vervoerder. Vraag per belangrijke route een actueel tarief op en neem verwerking en douane mee." },
      { question: "Mag de klant internationale retourkosten betalen?", answer: "Dat kan doorgaans wanneer dit vóór aankoop duidelijk is meegedeeld en binnen de toepasselijke consumentenregels past." },
      { question: "Zijn douanedocumenten nodig voor een retour buiten de EU?", answer: "Ja, meestal zijn correcte douanegegevens en een duidelijke aanduiding als retourgoederen nodig. Volg de instructies van vervoerder en douane." },
      { question: "Moet ieder goedkoop product worden teruggestuurd?", answer: "Niet altijd. Vergelijk retourtransport en verwerking met productwaarde, fraude- en duurzaamheidsrisico en juridische verplichtingen." },
    ],
    sources: [
      { label: "FedEx: internationale verzend- en douanehulpmiddelen", href: "https://www.fedex.com/en-nl/customs-tools.html" },
      { label: "FedEx: internationaal een pakket verzenden", href: "https://www.fedex.com/en-nl/how-to/send-a-package-to/internationally.html" },
      { label: "Europese Unie: retourneren en herroepingsrecht", href: "https://europa.eu/youreurope/citizens/consumers/shopping/returns/index_en.htm" },
    ],
    about: ["Internationaal retourneren", "Retourkosten", "Douane", "Retourportaal", "Webshop"],
    breadcrumb: "Internationaal retourneren",
  },

  "/kennisbank/piekdrukte-feestdagen": {
    title: "Piekdrukte feestdagen: zo bereid je je verzendproces voor op Black Friday en december",
    seoTitle: "Piekdrukte feestdagen: verzendproces voorbereiden | Sendwise",
    description:
      "Bereid je verzendproces voor op Black Friday, Sinterklaas en kerst met een capaciteitsplan, realistische levertijden, voorraad en vervoerdersalternatieven.",
    excerpt:
      "Voorkom verrassingen tijdens Black Friday en december met een concreet plan voor capaciteit, verpakkingen, deadlines en klantcommunicatie.",
    type: "Nieuws",
    category: "Piekdrukte",
    readTime: "± 7 min",
    publishedTime: "2026-08-18",
    image: "/kennisbank-piekdrukte.jpg",
    imageAlt: "Grote stapel verzenddozen tijdens een drukke e-commerceperiode",
    quickAnswer:
      "Bereid piekdrukte minimaal enkele weken vooraf voor: maak een volumeprognose, bespreek capaciteit met je verzendpartner, leg extra verpakkingsvoorraad aan en communiceer ruimere levertijden en een realistische laatste besteldag. Richt daarnaast een alternatief in voor storingen, capaciteitsproblemen of afwijkende pakketten.",
    introTitle: "Tijdens piekdrukte wordt iedere zwakke schakel zichtbaar",
    introEyebrow: "Black Friday, Sinterklaas en kerst",
    intro: [
      "In november en december stijgt niet alleen het ordervolume van webshops; ook vervoerders, servicepunten en klantenservices krijgen meer druk. Een kleine achterstand kan daardoor snel doorwerken in meerdere dagen vertraging.",
      "Klanten hebben rond feestdagen bovendien een harde verwachting: het pakket is vaak een cadeau. Duidelijke communicatie over bestelmoment en verwachte bezorgdag is dan net zo belangrijk als snelheid.",
      "Gebruik prognoses op basis van eerdere jaren, marketingkalender, voorraad en geplande acties. Deel uitzonderlijke volumes vroeg met je fulfilment- en verzendpartners.",
    ],
    sections: [
      {
        id: "voorbereiding",
        eyebrow: "Voor de piek begint",
        title: "Maak een capaciteitsplan",
        items: [
          { title: "Volumeprognose", text: "Schat orders per dag en per vervoerder, inclusief campagnepieken, backorders en verwachte retouren." },
          { title: "Personeel en werkplekken", text: "Plan voldoende capaciteit voor picken, inpakken, labelen, overdracht en klantenservice." },
          { title: "Verpakkingsvoorraad", text: "Bestel dozen, tape, labels en vulmateriaal ruim voordat leveranciers zelf in de piek komen." },
          { title: "Vervoerdersafspraken", text: "Bespreek pickupvolume, extra rolcontainers, tijdvakken en uitzonderingen vooraf." },
        ],
      },
      {
        id: "communicatie",
        eyebrow: "Beloof wat haalbaar is",
        title: "Communiceer realistische deadlines",
        paragraphs: [
          "Gebruik actuele aanleverdeadlines van vervoerders als input, maar bouw ruimte in voor je eigen verwerking en onverwachte drukte. Een vervoerdersdeadline is niet automatisch jouw veilige laatste besteldag.",
          "Toon tijdelijke levertijden op productpagina, winkelwagen, checkout, orderbevestiging en trackingpagina. Pas betaalde campagnes aan wanneer de beloofde bezorgdatum verandert.",
          "Vermijd absolute garanties die je niet zelf kunt beheersen. Geef een duidelijke verwachting en bied waar mogelijk een afhaal- of expressalternatief.",
        ],
      },
      {
        id: "noodplan",
        eyebrow: "Blijf verzenden bij verstoring",
        title: "Leg een alternatief scenario vast",
        steps: [
          "Bepaal welke tweede vervoerder je kunt gebruiken wanneer capaciteit of systemen uitvallen.",
          "Leg vast wie beslist over omschakelen en vanaf welke achterstand of foutgraad.",
          "Test vooraf of labels, pickups en tracking van het alternatief goed werken.",
          "Evalueer dagelijks orders, backlog, scans, vertragingen en klantvragen gedurende de piek.",
        ],
      },
    ],
    sendwise:
      "Bespreek verwachte piekvolumes tijdig met Sendwise. We helpen je pickup, vervoerdersmix en alternatieve routes vooraf inrichten, zodat je tijdens de drukste weken niet afhankelijk bent van improvisatie.",
    summary:
      "Een betrouwbare piekperiode begint met prognoses, voldoende voorraad en heldere afspraken. Communiceer een haalbare laatste besteldag, bouw een alternatief in en volg dagelijks zowel operationele achterstand als klantimpact.",
    faqs: [
      { question: "Wanneer moet ik beginnen met de voorbereiding op Black Friday?", answer: "Begin idealiter meerdere weken vooraf met prognoses, voorraad en vervoerdersafspraken. Voor grote volumestijgingen is eerder afstemmen verstandig." },
      { question: "Hoe bepaal ik de laatste besteldag voor kerst?", answer: "Combineer de actuele vervoerdersdeadline met je eigen verwerkingstijd en een veiligheidsmarge. Pas de datum aan wanneer de praktijk daarom vraagt." },
      { question: "Moet ik langere levertijden communiceren?", answer: "Ja, wanneer je eigen capaciteit of vervoerdersdruk dat waarschijnlijk maakt. Een realistische verwachting voorkomt meer teleurstelling dan een te optimistische belofte." },
      { question: "Waarom een tweede vervoerder gebruiken?", answer: "Een alternatief vermindert afhankelijkheid bij capaciteitstekort, storing, regionale problemen of pakkettypen die buiten de standaardvoorwaarden vallen." },
    ],
    sources: [
      { label: "PostNL: tips voor de feestdagen", href: "https://www.postnl.nl/zakelijk/e-commerceplein/5-tips-voor-de-feestdagen/" },
      { label: "DHL: peak season checklist", href: "https://www.dhl.com/discover/content/dam/global-master/1-business-advice/peak-season-advice/glo1016--refresh-of-the-key-sales-dates-for-2024/DHL_peak_season_checklist.pdf" },
    ],
    about: ["Piekdrukte", "Black Friday", "Feestdagen", "Verzendproces", "Capaciteitsplanning"],
    breadcrumb: "Piekdrukte tijdens feestdagen",
  },

  "/kennisbank/verzendlabel-maken": {
    title: "Verzendlabel makkelijk gemaakt: alles wat je moet weten",
    seoTitle: "Verzendlabel maken: eisen, fouten en tips | Sendwise",
    description:
      "Een verzendlabel maken zonder fouten? Lees welke gegevens erop staan, hoe je het label print en plakt en hoe verzendsoftware labels automatiseert.",
    excerpt:
      "Lees hoe je verzendlabels correct maakt, print en plakt en voorkom onleesbare barcodes, verwisselde pakketten en verkeerde services.",
    type: "Handleiding",
    category: "Verzendproces",
    readTime: "± 6 min",
    publishedTime: "2026-08-18",
    image: "/kennisbank-verzendlabel.jpg",
    imageAlt: "Veel gelabelde verzenddozen klaar voor verzending",
    quickAnswer:
      "Een goed verzendlabel bevat het juiste afleveradres, afzendergegevens, service-informatie en een scherp leesbare barcode. Print op het juiste formaat, plak het label vlak op de grootste zijde en niet over een rand of naad. Verwijder oude barcodes en controleer vóór printen adres, vervoerder, gewicht en gekozen service.",
    introTitle: "Het label stuurt je pakket door het netwerk",
    introEyebrow: "Klein document, grote impact",
    intro: [
      "Een verzendlabel is de machineleesbare identiteit van een pakket. Sorteerinstallaties gebruiken de barcode om de zending bij iedere stap te herkennen en naar de juiste route te sturen.",
      "Een gekreukte barcode, verkeerd adres of label op de verkeerde doos kan leiden tot handmatige verwerking, vertraging of een foutieve bezorging.",
      "Met een vaste print- en controleflow voorkom je het grootste deel van deze problemen, ook wanneer het volume stijgt.",
    ],
    sections: [
      {
        id: "inhoud",
        eyebrow: "Van adres tot barcode",
        title: "Wat staat er op een verzendlabel?",
        items: [
          { title: "Afleveradres", text: "Naam, straat, huisnummer, postcode, plaats en land van de ontvanger, correct overgenomen uit de order." },
          { title: "Afzender", text: "De gegevens of retouridentificatie die bij de gekozen vervoerdersdienst horen." },
          { title: "Barcode en zendingsnummer", text: "Unieke identificatie voor sortering, scans en track en trace." },
          { title: "Servicegegevens", text: "Codes voor vervoerder, product, route, gewichtscategorie en eventuele aanvullende dienst." },
        ],
      },
      {
        id: "plakken",
        eyebrow: "Zorg dat scanners het lezen",
        title: "Zo print en plak je het label correct",
        steps: [
          "Gebruik het formaat en de printerinstellingen die de vervoerder voorschrijft en schaal het label niet willekeurig.",
          "Controleer of tekst en barcode scherp, volledig en zonder witte strepen worden geprint.",
          "Plak het label vlak op de grootste zijde, bij voorkeur rechtsboven, en niet over een rand, sluiting of naad.",
          "Verwijder of bedek alle oude labels en barcodes wanneer je een doos opnieuw gebruikt.",
        ],
      },
      {
        id: "fouten",
        eyebrow: "Vóór overdracht controleren",
        title: "Veelgemaakte fouten voorkomen",
        paragraphs: [
          "Werk bij meerdere orders met een scancontrole tussen order, product, doos en label. Daarmee verklein je de kans dat een correct label op het verkeerde pakket belandt.",
          "Controleer adresvalidatie niet blind. Een technisch geldig adres kan nog steeds het verkeerde huisnummer of een onjuiste toevoeging bevatten.",
          "Weeg en meet afwijkende pakketten opnieuw. Een verkeerde categorie kan leiden tot toeslagen, vertraging of weigering. Gebruik aanvullende aanduidingen alleen wanneer de gekozen vervoerder en dienst die voorschrijven.",
        ],
      },
    ],
    sendwise:
      "Sendwise maakt verzendlabels vanuit je ordergegevens en gekozen vervoerdersdienst. Daardoor worden adres, productcode en tracking centraal verwerkt. Een vaste scan- en printflow helpt bovendien verwisselingen te voorkomen wanneer je meerdere orders achter elkaar verwerkt.",
    summary:
      "Controleer de ordergegevens, print een scherpe barcode en plak het label vlak op de grootste zijde zonder naden of oude barcodes. Automatiseer labelgeneratie en voeg bij hoger volume een scancontrole toe.",
    faqs: [
      { question: "Waar plak je een verzendlabel?", answer: "Plak het label vlak op de grootste zijde van het pakket, bij voorkeur rechtsboven, en niet over een rand, opening of naad." },
      { question: "Mag plakband over een barcode?", answer: "Vermijd plakband over de barcode. Glans, vouwen en luchtbellen kunnen het scannen bemoeilijken." },
      { question: "Kan ik een oude doos opnieuw gebruiken?", answer: "Ja, mits de doos nog stevig is en alle oude labels en barcodes volledig zijn verwijderd of onleesbaar zijn afgedekt." },
      { question: "Waarom worden labels automatisch gegenereerd?", answer: "Automatische generatie neemt order- en servicegegevens over, bespaart handwerk en verkleint invoerfouten. Controle op adres, gewicht en pakket blijft nodig." },
    ],
    sources: [
      { label: "PostNL: verzendlabels correct plakken", href: "https://www.postnl.nl/zakelijk/pakket-versturen/verzendlabels-plakken/" },
      { label: "PostNL: richtlijnen voor printkwaliteit van verzendlabels", href: "https://www.postnl.nl/Images/printkwaliteit-verzendlabels_tcm10-222563.pdf" },
    ],
    about: ["Verzendlabel", "Barcode", "Pakket verzenden", "Verzendsoftware", "Webshop"],
    breadcrumb: "Verzendlabel maken",
  },
  ...ADDITIONAL_KNOWLEDGE_ARTICLES,
  ...PPWR_KNOWLEDGE_ARTICLE,
  ...IMPORTED_KNOWLEDGE_ARTICLES,
  ...GUIDE_ARTICLES,
  ...WOOCOMMERCE_GUIDE_ARTICLE,
}

const GUIDE_PATHS = new Set([
  "/kennisbank/bol-com-koppelen",
  "/kennisbank/ccv-shop-koppelen",
  "/kennisbank/lightspeed-koppelen",
  "/kennisbank/magento-2-koppelen",
  "/kennisbank/mijnwebwinkel-koppelen",
  "/kennisbank/prestashop-koppelen",
  "/kennisbank/shopify-koppelen",
  "/kennisbank/woocommerce-koppelen",
])

const pexelsArticleImage = (file, imageAlt, author, photoId) => ({
  image: `/kennisbank-beelden/${file}`,
  imageAlt,
  imageCredit: {
    label: `${author} via Pexels`,
    href: `https://www.pexels.com/photo/${photoId}/`,
  },
})

const ARTICLE_IMAGE_OVERRIDES = {
  "/kennisbank/internationaal-verzenden": {
    image: "/kennisbank-beelden/fedex-vrachtvliegtuig.jpg",
    imageAlt: "FedEx-vrachtvliegtuigen op een luchthaven",
    imageCredit: { label: "Skyhawk4Life via Wikimedia Commons · CC BY 2.0", href: "https://commons.wikimedia.org/wiki/File:FedEx_aircraft.jpg" },
  },
  "/kennisbank/levertijd-postnl-nederland": {
    image: "/kennisbank-beelden/postnl-bezorgbus-groningen.jpg",
    imageAlt: "PostNL-bezorgbus in Groningen",
    imageCredit: { label: "Donald Trung via Wikimedia Commons", href: "https://commons.wikimedia.org/wiki/File:Post_NL_delivery_van,_Groningen_(2018).jpg" },
  },
  "/kennisbank/levertijd-postnl-duitsland": {
    image: "/kennisbank-beelden/postnl-kantoor-amsterdam.jpg",
    imageAlt: "PostNL-locatie in Amsterdam",
    imageCredit: { label: "Zhou Guanhuai via Wikimedia Commons · CC0", href: "https://commons.wikimedia.org/wiki/File:PostNL_Office.jpg" },
  },
  "/kennisbank/levertijd-postnl-frankrijk": {
    image: "/kennisbank-beelden/postnl-feestdagen-brievenbus.jpg",
    imageAlt: "PostNL-brievenbus tijdens de feestdagen",
    imageCredit: { label: "Klaas van Buiten via Wikimedia Commons · CC BY-SA 4.0", href: "https://commons.wikimedia.org/wiki/File:FeestdagenBrievenbusPostNl.jpg" },
  },
  "/kennisbank/levertijd-postnl-spanje": {
    image: "/kennisbank-beelden/postnl-brievenbus-rotterdam.jpg",
    imageAlt: "PostNL-brievenbus in Rotterdam",
    imageCredit: { label: "Someone Not Awful via Wikimedia Commons · CC BY-SA 4.0", href: "https://commons.wikimedia.org/wiki/File:PostNL_brievenbus_in_Ommoord.jpg" },
  },
  "/kennisbank/verzenden-naar-duitsland": {
    image: "/kennisbank-beelden/dhl-pakketautomaat.jpg",
    imageAlt: "DHL-pakketautomaat in Duitsland",
    imageCredit: { label: "Herbert167 via Wikimedia Commons", href: "https://commons.wikimedia.org/wiki/File:Deutsche_Post_DHL_Poststation.jpg" },
  },
  "/kennisbank/levertijd-dhl-nederland": {
    image: "/kennisbank-beelden/dhl-bestelbus-stad.jpg",
    imageAlt: "DHL-bestelbus tijdens een bezorgronde",
    imageCredit: { label: "Raysonho via Wikimedia Commons · CC0", href: "https://commons.wikimedia.org/wiki/File:DHLVan4.jpg" },
  },
  "/kennisbank/levertijd-dhl-frankrijk": {
    image: "/kennisbank-beelden/dhl-elektrische-bestelbus.jpg",
    imageAlt: "Elektrische DHL-bestelbus",
    imageCredit: { label: "Mateusmatsuda via Wikimedia Commons · CC BY 4.0", href: "https://commons.wikimedia.org/wiki/File:DHL_delivery_vehicle_alternative_fuel_Peugeot.jpg" },
  },
  "/kennisbank/levertijd-dhl-spanje": {
    image: "/kennisbank-beelden/dhl-bestelbus-duitsland.jpg",
    imageAlt: "DHL-bestelbus in Duitsland",
    imageCredit: { label: "Stefan Kühn via Wikimedia Commons · CC0", href: "https://commons.wikimedia.org/wiki/File:DHL-Fahrzeug.jpg" },
  },
  "/kennisbank/gofo-voor-webshops": {
    image: "/kennisbank-beelden/gofo-bestelbus-in-beweging.png",
    imageAlt: "GOFO-bestelbus onderweg",
    imageCredit: { label: "GOFO Media Hub", href: "https://hub.gofo.com/nl-nl/gofo-media-hub" },
  },
  "/kennisbank/levertijd-gofo-nederland": {
    image: "/kennisbank-beelden/gofo-landelijke-dekking.gif",
    imageAlt: "Kaart van de landelijke GOFO-dekking in Nederland",
    imageCredit: { label: "GOFO Netherlands", href: "https://www.linkedin.com/company/gofo-netherlands" },
  },
  "/kennisbank/veelgestelde-vragen-pakketverzending": {
    image: "/kennisbank-beelden/faq-pakketverzending.jpg",
    imageAlt: "Klant ontvangt een pakket aan de deur",
    imageCredit: { label: "Pavel Danilyuk via Pexels", href: "https://www.pexels.com/photo/a-woman-receiving-a-package-7190867/" },
  },
  "/kennisbank/goedkoopste-vervoerder-pakket": {
    image: "/kennisbank-beelden/goedkoopste-vervoerder.jpg",
    imageAlt: "Bestelbus vol pakketten voor internationale verzending",
    imageCredit: { label: "Wojciech Kotlicki via Pexels", href: "https://www.pexels.com/photo/boxes-in-delivery-truck-in-warehouse-21838827/" },
  },
  "/kennisbank/herroepingsrecht-verzendkosten": {
    image: "/kennisbank-beelden/herroepingsrecht-pakket.jpg",
    imageAlt: "Persoon houdt een pakket met verzendlabel vast",
    imageCredit: { label: "Polina Tankilevitch via Pexels", href: "https://www.pexels.com/photo/a-person-holding-a-delivery-box-4440792/" },
  },
  "/kennisbank/aansprakelijkheid-verzending": {
    image: "/kennisbank-beelden/aansprakelijkheid-breekbaar.jpg",
    imageAlt: "Kartonnen pakketten met breekbaar-markeringen",
    imageCredit: { label: "Tima Miroshnichenko via Pexels", href: "https://www.pexels.com/photo/close-up-photo-of-stacked-carton-boxes-6169674/" },
  },
  "/kennisbank/verzendplatform-vs-vervoerder": {
    image: "/kennisbank-beelden/verzendplatform-magazijn.jpg",
    imageAlt: "Medewerker loopt door een magazijn met voorraad en pakketten",
    imageCredit: { label: "Tiger Lily via Pexels", href: "https://www.pexels.com/photo/man-walking-on-a-warehouse-4480794/" },
  },
  "/kennisbank/laatste-besteldag-feestdagen": {
    image: "/kennisbank-beelden/feestdagen-pakketten.jpg",
    imageAlt: "Stapel pakketten klaar voor bezorging",
    imageCredit: { label: "Polina Tankilevitch via Pexels", href: "https://www.pexels.com/photo/stacks-of-boxes-ready-for-delivery-4440800/" },
  },
  "/kennisbank/wat-is-een-verzendplatform": {
    image: "/kennisbank-beelden/verzendplatform-bestelbus.jpg",
    imageAlt: "Bezorger haalt pakketten uit een bestelbus",
    imageCredit: { label: "Tima Miroshnichenko via Pexels", href: "https://www.pexels.com/photo/delivery-man-getting-packages-from-a-van-6169177/" },
  },
  "/kennisbank/verzendbeleid-pagina": {
    image: "/kennisbank-beelden/verzendbeleid-label.jpg",
    imageAlt: "Verzenddoos met adreslabel",
    imageCredit: { label: "Albina White via Pexels", href: "https://www.pexels.com/photo/cardboard-box-with-a-label-12053213/" },
  },
  "/kennisbank/verpakkingsafval-verpact": {
    image: "/kennisbank-beelden/verpakkingsafval-dozen.jpg",
    imageAlt: "Gestapelde kartonnen dozen voor hergebruik en recycling",
    imageCredit: { label: "Artem Podrez via Pexels", href: "https://www.pexels.com/photo/close-up-of-boxes-5025503/" },
  },
  "/kennisbank/pakket-geweigerd-door-klant": {
    image: "/kennisbank-beelden/pakket-geweigerd-bestelbus.jpg",
    imageAlt: "Pakketten in de laadruimte van een bestelbus",
    imageCredit: { label: "Kampus Production via Pexels", href: "https://www.pexels.com/photo/brown-cardboard-boxes-inside-a-delivery-van-7843987/" },
  },
  "/kennisbank/levertijd-nederland-algemeen": {
    image: "/kennisbank-beelden/levertijd-nederland-labels.jpg",
    imageAlt: "Pakketten met verzendlabels klaar voor verzending",
    imageCredit: { label: "Polina Tankilevitch via Pexels", href: "https://www.pexels.com/photo/mailing-details-paste-on-the-boxes-4440789/" },
  },
  "/kennisbank/levertijd-fedex-belgie": pexelsArticleImage(
    "belgium-brussels.jpg",
    "Skyline van Brussel als bestemming voor FedEx-zendingen naar België",
    "Lexi Lauwers",
    32952754,
  ),
  "/kennisbank/levertijd-fedex-duitsland": pexelsArticleImage(
    "germany-berlin.jpg",
    "Skyline van Berlijn als bestemming voor FedEx-zendingen naar Duitsland",
    "János Csatlós",
    20663612,
  ),
  "/kennisbank/levertijd-fedex-frankrijk": pexelsArticleImage(
    "france-paris.jpg",
    "Skyline van Parijs als bestemming voor FedEx-zendingen naar Frankrijk",
    "Diego F. Parra",
    16923130,
  ),
  "/kennisbank/levertijd-fedex-spanje": pexelsArticleImage(
    "spain-barcelona.jpg",
    "Skyline van Barcelona als bestemming voor FedEx-zendingen naar Spanje",
    "Samar L.",
    36286755,
  ),
  "/kennisbank/levertijd-fedex-vs": pexelsArticleImage(
    "usa-new-york.jpg",
    "Skyline van New York als bestemming voor FedEx-zendingen naar de Verenigde Staten",
    "Brent Singleton",
    36486508,
  ),
  "/kennisbank/levertijd-fedex-vk": pexelsArticleImage(
    "uk-london.jpg",
    "Skyline van Londen als bestemming voor FedEx-zendingen naar het Verenigd Koninkrijk",
    "David Allen",
    34311779,
  ),
  "/kennisbank/levertijd-fedex-mexico": pexelsArticleImage(
    "mexico-city.jpg",
    "Skyline van Mexico-Stad als bestemming voor FedEx-zendingen naar Mexico",
    "Axell crz",
    12252296,
  ),
  "/kennisbank/levertijd-fedex-denemarken": pexelsArticleImage(
    "denmark-copenhagen.jpg",
    "Skyline van Kopenhagen als bestemming voor FedEx-zendingen naar Denemarken",
    "Ezequiel Filiberto",
    15687267,
  ),
  "/kennisbank/levertijd-fedex-zweden": pexelsArticleImage(
    "sweden-stockholm.jpg",
    "Skyline van Stockholm als bestemming voor FedEx-zendingen naar Zweden",
    "Ranger Zang",
    17151095,
  ),
  "/kennisbank/levertijd-fedex-noorwegen": pexelsArticleImage(
    "norway-oslo.jpg",
    "Skyline van Oslo als bestemming voor FedEx-zendingen naar Noorwegen",
    "@nomundodejr Jr.",
    19735999,
  ),
  "/kennisbank/levertijd-fedex-zwitserland": pexelsArticleImage(
    "switzerland-zurich.jpg",
    "Skyline van Zürich als bestemming voor FedEx-zendingen naar Zwitserland",
    "Ana Kenk",
    36478843,
  ),
  "/kennisbank/verzendkosten-drempelbedrag": pexelsArticleImage(
    "verzenddrempel-berekenen.jpg",
    "Webshopeigenaar berekent een passend drempelbedrag voor gratis verzending",
    "Mikhail Nilov",
    8296991,
  ),
  "/kennisbank/verzendkosten-berekenen": pexelsArticleImage(
    "verzendkosten-calculator.jpg",
    "Calculator en laptop voor het berekenen van verzendkosten",
    "weCare Media",
    10020082,
  ),
  "/kennisbank/besparen-verzendkosten": pexelsArticleImage(
    "besparen-verzendkosten.jpg",
    "Financiële analyse om te besparen op verzendkosten",
    "Tima Miroshnichenko",
    6694492,
  ),
  "/kennisbank/brandstoftoeslag-uitgelegd": pexelsArticleImage(
    "brandstoftoeslag-kosten.jpg",
    "Eurobiljetten en calculator bij een overzicht van variabele verzendkosten",
    "Alesia Kozik",
    6771426,
  ),
  "/kennisbank/kosten-verzendplatform": pexelsArticleImage(
    "platformkosten-begroten.jpg",
    "Ondernemer begroot de kosten van een verzendplatform",
    "Kaboompics.com",
    5900033,
  ),
  "/kennisbank/verzendtijden-productpagina": pexelsArticleImage(
    "levertijd-productpagina.jpg",
    "Webshopproductpagina op een laptop waarop levertijdinformatie kan worden getoond",
    "Pavel Danilyuk",
    7190944,
  ),
  "/kennisbank/verzendkosten-winkelwagen": pexelsArticleImage(
    "verzendkosten-winkelwagen.jpg",
    "Online winkelwagen en checkout waarin verzendkosten zichtbaar worden",
    "Pavel Danilyuk",
    6407760,
  ),
  "/kennisbank/verzendopties-kortingsacties": pexelsArticleImage(
    "korting-pakketbeleving.jpg",
    "Open webshopbestelling met persoonlijke kaart als onderdeel van een actie",
    "RDNE Stock project",
    7310245,
  ),
  "/kennisbank/verzendkosten-ab-testen": pexelsArticleImage(
    "verzendkosten-ab-test.jpg",
    "Analyticsdashboard voor het vergelijken van resultaten van verzendkostenexperimenten",
    "Atlantic Ambience",
    12969403,
  ),
  "/kennisbank/juiste-verpakking-kiezen": pexelsArticleImage(
    "verpakking-opmeten.jpg",
    "Beschermd product wordt opgemeten voor de juiste verzendverpakking",
    "Caique Araujo",
    16039751,
  ),
  "/kennisbank/kleding-verzenden": pexelsArticleImage(
    "kleding-verpakken.jpg",
    "Kleding netjes verpakt in een compacte verzenddoos",
    "Ron Lach",
    9594421,
  ),
  "/kennisbank/sieraden-waardevolle-producten": pexelsArticleImage(
    "sieraden-verpakken.jpg",
    "Webshopondernemer verpakt een waardevol product zorgvuldig als cadeau",
    "RDNE Stock project",
    7309207,
  ),
  "/kennisbank/verpakkingsformaten-standaardiseren": pexelsArticleImage(
    "verpakkingsformaten-magazijn.jpg",
    "Gestandaardiseerde kartonnen dozen gestapeld in een magazijn",
    "Arthur Uzoagba",
    29653988,
  ),
  "/kennisbank/retourlabel-automatisch-meesturen": pexelsArticleImage(
    "retourlabel-pakketten.jpg",
    "Verzenddozen die met een retourlabel kunnen worden teruggestuurd",
    "Artem Podrez",
    5025503,
  ),
  "/kennisbank/retourpercentage-verlagen": pexelsArticleImage(
    "retourpercentage-online-shopper.jpg",
    "Online shopper bekijkt producten op een laptop voordat zij bestelt",
    "Polina Tankilevitch",
    5585795,
  ),
  "/kennisbank/retourregels-herroepingsrecht": pexelsArticleImage(
    "retourregels-pakketoverdracht.jpg",
    "Klant ontvangt een pakket waarop retourregels van toepassing kunnen zijn",
    "Ivan S",
    7621135,
  ),
  "/kennisbank/track-trace-eigen-huisstijl": pexelsArticleImage(
    "branded-tracking-smartphone.jpg",
    "Bezorger controleert actuele track-en-trace-informatie op een smartphone",
    "Mike Jones",
    9461969,
  ),
  "/kennisbank/bezorgervaring-klantbeoordelingen": pexelsArticleImage(
    "bezorgervaring-feedback.jpg",
    "Feedbackscherm voor een beoordeling van de bezorgervaring",
    "Erik Mclean",
    4249027,
  ),
  "/kennisbank/orderbevestiging-verzendbevestiging": pexelsArticleImage(
    "orderbevestiging-webshop.jpg",
    "Klanten bekijken samen bestel- en verzendinformatie op een laptop",
    "Polina Tankilevitch",
    5585811,
  ),
  "/kennisbank/levertijd-bpost-belgie": pexelsArticleImage(
    "bpost-belgie-stad.jpg",
    "Brusselse skyline als bestemming voor een bpost-zending binnen België",
    "Ann H",
    38073141,
  ),
  "/kennisbank/verzenden-startende-webshop": pexelsArticleImage(
    "startende-webshop-inpakken.jpg",
    "Startende webshopondernemer pakt bestellingen in vanuit een werkruimte",
    "Komang dewi",
    7436476,
  ),
  "/kennisbank/webshop-starten-verzending-regelen": pexelsArticleImage(
    "webshop-starten-orders.jpg",
    "Webshopteam verwerkt de eerste bestellingen en verzendlabels",
    "Kampus Production",
    7857532,
  ),
  "/kennisbank/verzendregels-automatiseren": pexelsArticleImage(
    "verzendregels-analytics.jpg",
    "Analytics op een laptop als beeld voor geautomatiseerde verzendregels",
    "Tiger Lily",
    7109316,
  ),
  "/kennisbank/verzenden-via-bol-com": pexelsArticleImage(
    "bol-orders-inpakken.jpg",
    "Online verkoper verwerkt en verpakt marketplacebestellingen",
    "Kampus Production",
    7289725,
  ),
}

export const KNOWLEDGE_ARTICLES = Object.fromEntries(
  Object.entries(RAW_KNOWLEDGE_ARTICLES).map(([path, article]) => [
    path,
    {
      ...article,
      ...(ARTICLE_IMAGE_OVERRIDES[path] || {}),
      type: GUIDE_PATHS.has(path) ? "Handleiding" : NEWS_ARTICLES[path]?.type || "Blog",
      ...(ARTICLE_IMAGE_OVERRIDES[path] ? { imageClassName: "object-cover", imageBackground: "bg-[#eef3f8]" } : {}),
    },
  ]),
)

export const KNOWLEDGE_ARTICLE_PATHS = Object.keys(KNOWLEDGE_ARTICLES)
