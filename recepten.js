/* =====================================================================
   GARAJ RECEPTEN
   Dit bestand wordt gemaakt door het beheerformulier op garaj.nl/beheer.
   Liever met de hand aanpassen? Dat kan; let op de komma's en aanhalingstekens.

   ingredienten (items): [hoeveelheid, eenheid, naam, toelichting]
     hoeveelheid null + eenheid ""           = komt in de regel "Naar smaak"
     hoeveelheid null + eenheid "naar wens"  = eigen regel zonder getal
     hoeveelheid [1, 2]                      = van-tot
   stappen: timer = minuten voor de kookwekker
   foto: bestandsnaam van de foto, vierkant (bijv. "bolognesesaus.jpg")
   toegevoegd: datum "JJJJ-MM-DD"; het label Nieuw staat er 60 dagen
   lekkerBij: slug van een ander recept, of vrije tekst
   ===================================================================== */
var GARAJ_DATA = {
  "versie": "2026-12-01.2",
  "GANGEN": [
    {
      "id": "soep",
      "naam": "Soepen & voorgerechten",
      "kort": "Soepen",
      "foto": "gang-soep.jpg"
    },
    {
      "id": "hoofdgerecht",
      "naam": "Hoofdgerechten",
      "kort": "Hoofdgerechten",
      "foto": "gang-hoofdgerecht.jpg"
    },
    {
      "id": "bijgerecht",
      "naam": "Bijgerechten & salades",
      "kort": "Bijgerechten",
      "foto": "gang-bijgerecht.jpg"
    },
    {
      "id": "dessert",
      "naam": "Desserts",
      "kort": "Desserts"
    }
  ],
  "LABELS": {
    "vooraf": "vooraf te maken",
    "barbecue": "barbecue",
    "vegetarisch": "vegetarisch",
    "comfortfood": "comfortfood",
    "pittig": "pittig",
    "laag-traag": "laag en traag",
    "snel": "binnen 30 minuten"
  },
  "RECEPTEN": [
    {
      "slug": "griekse-witte-koolsalade",
      "titel": "Griekse witte koolsalade",
      "gang": "bijgerecht",
      "keuken": "Grieks",
      "labels": [
        "vooraf",
        "barbecue",
        "vegetarisch"
      ],
      "favoriet": true,
      "foto": "griekse-witte-koolsalade.jpg",
      "toegevoegd": "",
      "noot": "Na jarenlang experimenteren, weinig genieten en veel weggooien is het eindelijk gelukt. Heerlijk als het 30 graden is en de barbecue aan staat.",
      "intro": "Het basisrecept om witte kool op een Griekse manier te bereiden. Naar wens snijd je er nog een worteltje in julienne, wat paprika of komkommer bij.",
      "tijd": "± 3 dagen, waarvan 20 minuten werk",
      "porties": 1,
      "portieWoord": [
        "kool",
        "kolen"
      ],
      "benodigdheden": [
        "Vergiet",
        "Kom"
      ],
      "onderdelen": [
        {
          "kop": null,
          "items": [
            [
              1,
              "",
              "witte kool",
              "vers en ongesneden"
            ],
            [
              6,
              "el",
              "azijn",
              "ik gebruik witte wijnazijn"
            ],
            [
              4,
              "el",
              "olijfolie"
            ],
            [
              2,
              "el",
              "zout"
            ],
            [
              1,
              "el",
              "suiker",
              "optioneel; ik laat hem weg, ik houd van zuur"
            ],
            [
              0.5,
              "l",
              "mineraalwater met bubbels"
            ]
          ]
        }
      ],
      "stappen": [
        {
          "kop": "Snijden",
          "tekst": "Snijd de kool door de helft en snijd het harde gedeelte er in een driehoek uit. Snijd de kool in de lengte in dunne stukken. Raspen kan ook, maar ongelijke stukjes vind ik juist lekker. Doe de kool in het vergiet."
        },
        {
          "kop": "Zouten en kneden",
          "tijd": "5 min + 30 min uitlekken",
          "timer": 30,
          "timerNaam": "Kool uitlekken",
          "tekst": "Strooi het zout over de kool en kneed het er 5 minuten stevig in. In kleinere porties kneden is minder zwaar en net zo effectief. Laat de kool een half uur uitlekken boven de gootsteen of een pan en gooi het vocht weg."
        },
        {
          "kop": "Aanmaken",
          "tijd": "24 uur",
          "tekst": "Giet de azijn, de olijfolie en eventueel de suiker over de kool. Kneed nog 2 minuten en zet de kool afgedekt 24 uur in de koelkast."
        },
        {
          "kop": "Mineraalwater",
          "tijd": "minimaal 48 uur",
          "tekst": "Je ruikt nu een sterke koolgeur en de kool smaakt erg zout. Dat hoort zo. Giet het mineraalwater erover, schep om met twee lepels en zet de kool minimaal 48 uur weg. Tot 5 dagen in de koelkast geeft het beste resultaat."
        }
      ],
      "tip": "Na het mineraalwater verandert de geur snel. Blijf proeven. Te zout? Spoel de kool in het vergiet met koud water. Te zuur? Spoelen of een beetje suiker toevoegen.",
      "lekkerBij": [
        "Alles van de barbecue",
        "kip-paprikasch"
      ]
    },
    {
      "slug": "bolognesesaus",
      "titel": "Bolognesesaus",
      "gang": "hoofdgerecht",
      "keuken": "Italiaans",
      "labels": [
        "comfortfood",
        "laag-traag"
      ],
      "favoriet": true,
      "foto": "bolognesesaus.jpg",
      "toegevoegd": "",
      "noot": "Het geheim zit in de tomatenpuree die je apart in de pan bakt, en in de pasta die je met een scheut kookwater door de saus roert.",
      "intro": "Een volle saus die minimaal een uur zachtjes trekt. Langer mag altijd, zolang alles onder vocht staat.",
      "tijd": "± 1 uur 20 min",
      "porties": 4,
      "portieWoord": [
        "persoon",
        "personen"
      ],
      "onderdelen": [
        {
          "kop": null,
          "items": [
            [
              400,
              "g",
              "gemengd gehakt"
            ],
            [
              1,
              "",
              "wortel"
            ],
            [
              1,
              "",
              "ui"
            ],
            [
              1,
              "",
              "stengel bladselderij"
            ],
            [
              [
                1,
                2
              ],
              "dl",
              "rode wijn",
              "fruitig"
            ],
            [
              1,
              "",
              "laurierblad"
            ],
            [
              0.5,
              "l",
              "runderbouillon"
            ],
            [
              null,
              "",
              "tomatenpuree"
            ],
            [
              null,
              "",
              "Italiaanse kruiden"
            ],
            [
              null,
              "",
              "olijfolie"
            ]
          ]
        }
      ],
      "stappen": [
        {
          "kop": "Dichtschroeien en blussen",
          "tekst": "Verhit een beetje olijfolie in een ruime pan. Bak het gehakt met Italiaanse kruiden tot het dichtgeschroeid is; niet rul bakken. Maak het gehakt tijdens het bakken los met een garde. Blus met de wijn en roer een paar minuten tot de alcohol verdampt is."
        },
        {
          "kop": "Groente en tomatenpuree",
          "tijd": "± 9 min",
          "timer": 9,
          "timerNaam": "Groente en puree",
          "tekst": "Voeg de fijngehakte wortel, ui en bladselderij toe en bak 2 minuten mee. Maak een plekje vrij in de pan en bak de tomatenpuree daar 2 minuten direct in de pan; zo wordt hij zoeter. Meng alles en bak nog 5 minuten op middelhoog vuur."
        },
        {
          "kop": "Laten trekken",
          "tijd": "minimaal 1 uur",
          "timer": 60,
          "timerNaam": "Bolognese trekken",
          "tekst": "Voeg runderbouillon toe tot alles onder staat. Leg het laurierblad erin en zet de deksel iets schuin op de pan. Laat minimaal een uur zachtjes trekken. Je kunt de saus uitbreiden met gezeefde tomaten of een potje arrabbiatasaus."
        }
      ],
      "tip": "Lekker uit te breiden met champignons. Roer de spaghetti of andere pasta door de saus met een scheut kookwater van de pasta. Variant: gebruik drie soorten gehakt (rund, varken en kalf), leg naast het laurierblad een takje rozemarijn mee en maak af met geraspte Parmezaan en wat gehakte peterselie.",
      "lekkerBij": [
        "Spaghetti of andere pasta, met een scheut kookwater door de saus"
      ]
    },
    {
      "slug": "kip-paprikasch",
      "titel": "Garaj's kip-paprikasch",
      "gang": "hoofdgerecht",
      "keuken": "Hongaars",
      "labels": [
        "comfortfood",
        "laag-traag"
      ],
      "favoriet": true,
      "foto": "kip-paprikasch.jpg",
      "toegevoegd": "",
      "noot": "Mijn eigen special. Een gladde paprikasaus door de groenten te pureren, een uur laten intrekken en verse frieten erbij.",
      "intro": "Kip in een gladde saus van paprika, ui en flink wat paprikapoeder. Neem de tijd: laag vuur en om de vijf minuten roeren.",
      "tijd": "± 1 uur 45 min",
      "porties": 4,
      "portieWoord": [
        "persoon",
        "personen"
      ],
      "onderdelen": [
        {
          "kop": null,
          "items": [
            [
              800,
              "g",
              "kipfilet"
            ],
            [
              2,
              "",
              "rode paprika's"
            ],
            [
              2,
              "",
              "middelgrote uien"
            ],
            [
              3,
              "",
              "tenen knoflook"
            ],
            [
              2,
              "",
              "kipbouillonblokjes",
              "voor 1 liter bouillon"
            ],
            [
              1,
              "",
              "klein blikje tomatenpuree"
            ],
            [
              null,
              "naar wens",
              "verse peterselie"
            ]
          ]
        },
        {
          "kop": "Kruiden en verder",
          "items": [
            [
              null,
              "naar wens",
              "paprikapoeder",
              "flink"
            ],
            [
              null,
              "",
              "Vegeta"
            ],
            [
              null,
              "",
              "witte peper"
            ],
            [
              null,
              "",
              "kookroom"
            ],
            [
              null,
              "",
              "bloem om te binden"
            ],
            [
              null,
              "",
              "olijfolie, roomboter en Croma"
            ]
          ]
        }
      ],
      "stappen": [
        {
          "kop": "Bouillon",
          "tekst": "Maak 1 liter kipbouillon en laat hem afkoelen. Koud hoeft niet."
        },
        {
          "kop": "Kip aanbraden",
          "tekst": "Snijd de kipfilet schoon en in blokjes. Kruid goed met Vegeta en witte peper. Bak de kip in Croma in een pan met een goede antiaanbaklaag. De kip hoeft niet gaar, wel mooi bruin van buiten. Laat afkoelen op een bord."
        },
        {
          "kop": "Groentepap",
          "tijd": "± 15 min",
          "timer": 15,
          "timerNaam": "Groentepap",
          "tekst": "Doe een beetje olijfolie en roomboter in dezelfde pan. Snijd de uien en paprika's grof en bak ze zacht zonder dat ze kleuren. Bak daarna de fijngesneden knoflook nog 5 minuten mee. Pureer alles met de staafmixer tot een gladde pap."
        },
        {
          "kop": "Samenvoegen en laten trekken",
          "tijd": "minimaal 1 uur",
          "timer": 60,
          "timerNaam": "Paprikasch trekken",
          "tekst": "Doe olijfolie in de pan met de kip en flink wat paprikapoeder en bak mee. Roer de tomatenpuree erdoor en bak 5 minuten door. Voeg de bouillon, de groentepap en de fijngesneden peterselie toe. Laat minimaal een uur intrekken op laag vuur en roer om de 5 minuten."
        },
        {
          "kop": "Binden en serveren",
          "tekst": "Maak verse frieten erbij. Is de kip-paprikasch nog te waterig? Schud wat bloem door een zeefje boven de pan en roer tot de saus gebonden is."
        }
      ],
      "tip": "De groentepap is het hart van dit gerecht. Laat de uien en paprika's echt zacht worden voordat je mixt.",
      "lekkerBij": [
        "Verse frieten",
        "griekse-witte-koolsalade"
      ]
    },
    {
      "slug": "kip-boursin",
      "titel": "Kip boursin",
      "gang": "hoofdgerecht",
      "keuken": "Nederlands",
      "labels": [
        "comfortfood",
        "laag-traag"
      ],
      "favoriet": false,
      "foto": "kip-boursin.jpg",
      "toegevoegd": "",
      "intro": "Kip die anderhalf uur zachtjes gaart in champignonsoep en wordt afgemaakt met Boursin, sambal en kookroom.",
      "tijd": "± 2 uur",
      "porties": 4,
      "portieWoord": [
        "persoon",
        "personen"
      ],
      "onderdelen": [
        {
          "kop": null,
          "items": [
            [
              800,
              "g",
              "kipfilet"
            ],
            [
              1,
              "l",
              "champignonsoep",
              "ik gebruik Unox"
            ],
            [
              2,
              "",
              "middelgrote uien"
            ],
            [
              1,
              "",
              "pakje Boursin",
              "150 g, knoflook en fijne kruiden"
            ],
            [
              null,
              "",
              "Vegeta"
            ],
            [
              null,
              "",
              "witte peper"
            ],
            [
              null,
              "",
              "sambal"
            ],
            [
              null,
              "",
              "kookroom"
            ],
            [
              null,
              "",
              "bloem om te binden"
            ],
            [
              null,
              "",
              "olie, roomboter en Croma"
            ]
          ]
        }
      ],
      "stappen": [
        {
          "kop": "Kip aanbraden",
          "tekst": "Snijd de kipfilet schoon en in blokjes. Kruid goed met Vegeta en witte peper. Bak de kip in Croma in een pan met een goede antiaanbaklaag. De kip hoeft niet gaar, wel mooi bruin van buiten. Laat afkoelen op een bord."
        },
        {
          "kop": "Uien",
          "tekst": "Snijd de uien klein en bak ze in olie en roomboter. Ze mogen niet bruin worden, wel zacht. Voeg de kip weer toe."
        },
        {
          "kop": "Garen",
          "tijd": "minimaal 1,5 uur",
          "timer": 90,
          "timerNaam": "Kip boursin garen",
          "tekst": "Voeg de champignonsoep toe en laat alles op laag vuur minimaal anderhalf uur garen. Roer af en toe."
        },
        {
          "kop": "Afmaken",
          "tekst": "Roer de Boursin door de saus tot hij helemaal gesmolten is. Voeg daarna een beetje sambal en kookroom toe. Bind eventueel met een beetje bloem."
        }
      ],
      "lekkerBij": [
        "Rijst of verse frieten"
      ]
    },
    {
      "slug": "servische-bonensoep",
      "titel": "Servische bonensoep",
      "gang": "soep",
      "keuken": "Servisch",
      "labels": [
        "pittig",
        "comfortfood"
      ],
      "favoriet": false,
      "foto": "servische-bonensoep.jpg",
      "toegevoegd": "",
      "intro": "Stevige soep met pittige Debrecener worst, witte bonen en paprika. Gebonden en afgemaakt met een scheut room.",
      "tijd": "± 45 min",
      "porties": 4,
      "portieWoord": [
        "persoon",
        "personen"
      ],
      "onderdelen": [
        {
          "kop": null,
          "items": [
            [
              null,
              "naar wens",
              "Debrecener worst",
              "pittige worst uit Hongarije en de Balkan"
            ],
            [
              1,
              "",
              "grote ui",
              "gesnipperd"
            ],
            [
              [
                1,
                2
              ],
              "",
              "preien",
              "gesneden, met veel groen"
            ],
            [
              2,
              "",
              "middelgrote wortels"
            ],
            [
              1,
              "",
              "teen knoflook",
              "in plakjes"
            ],
            [
              1,
              "",
              "rode paprika",
              "ontveld"
            ],
            [
              1,
              "",
              "aardappel",
              "in kleine blokjes"
            ],
            [
              200,
              "ml",
              "tomatensaus"
            ],
            [
              720,
              "g",
              "witte bonen in tomatensaus"
            ],
            [
              1,
              "",
              "kipbouillonblokje"
            ]
          ]
        },
        {
          "kop": "Kruiden en afmaken",
          "items": [
            [
              null,
              "",
              "Vegeta"
            ],
            [
              null,
              "",
              "paprikapoeder"
            ],
            [
              null,
              "",
              "chilipoeder"
            ],
            [
              null,
              "",
              "tijm"
            ],
            [
              null,
              "",
              "oregano"
            ],
            [
              null,
              "",
              "bloem"
            ],
            [
              null,
              "",
              "kookroom"
            ]
          ]
        }
      ],
      "stappen": [
        {
          "kop": "Groente aanbakken",
          "tekst": "Verhit olie in een soeppan. Bak de ui, prei, wortel, knoflook en paprika met Vegeta. De groente mag niet bruin worden; blus zo nodig met een scheut water."
        },
        {
          "kop": "Water, worst en kruiden",
          "tekst": "Vul aan met water en voeg de worst in kleine plakjes toe, samen met de aardappel en de tomatensaus. Voeg paprikapoeder, chilipoeder, tijm en oregano toe en verkruimel het bouillonblokje erboven."
        },
        {
          "kop": "Bonen",
          "tekst": "Voeg de bonen toe. Roer voorzichtig, zodat ze heel blijven."
        },
        {
          "kop": "Binden en afmaken",
          "tekst": "Schud bloem door een zeefje boven de soep tot de vetoogjes weg zijn. Maak af met kookroom en laat 10 seconden opkoken."
        }
      ],
      "lekkerBij": [
        "Vers brood"
      ]
    },
    {
      "slug": "grieks-knoflookbrood-fetadip",
      "titel": "Grieks knoflookbrood met pittige paprika-fetadip",
      "gang": "soep",
      "keuken": "Grieks",
      "labels": [
        "pittig",
        "vegetarisch"
      ],
      "favoriet": false,
      "foto": "grieks-knoflookbrood-fetadip.jpg",
      "toegevoegd": "2026-10-10",
      "intro": "Knapperige ciabatta met boter van geroosterde knoflook, met daarbij een romige dip van feta, Griekse yoghurt, geroosterde paprika en chilivlokken. Terwijl de knoflook in de oven zit, maak je de dip.",
      "tijd": "± 45 min, waarvan 20 minuten werk",
      "porties": 1,
      "portieWoord": [
        "schaal",
        "schalen"
      ],
      "benodigdheden": [
        "Keukenmachine",
        "Knoflookpers",
        "Bakblik met bakpapier",
        "Kom"
      ],
      "onderdelen": [
        {
          "kop": "Pittige paprika-fetadip",
          "items": [
            [
              275,
              "g",
              "feta",
              "zo goed mogelijk, liefst Griekse feta uit het vat"
            ],
            [
              200,
              "g",
              "Griekse yoghurt"
            ],
            [
              1,
              "",
              "geroosterde rode paprika",
              "zelf geroosterd of uit een pot"
            ],
            [
              1,
              "",
              "teen knoflook"
            ],
            [
              2,
              "tl",
              "chilivlokken",
              "of 1 verse chilipeper"
            ],
            [
              2,
              "el",
              "olijfolie"
            ]
          ]
        },
        {
          "kop": "Knoflookbrood",
          "items": [
            [
              1,
              "",
              "afbakciabatta"
            ],
            [
              100,
              "g",
              "ongezouten roomboter",
              "op kamertemperatuur"
            ],
            [
              0.5,
              "",
              "bol knoflook",
              "tenen ongepeld"
            ],
            [
              null,
              "naar wens",
              "verse peterselie",
              "een paar takjes, fijngehakt"
            ],
            [
              1,
              "tl",
              "cayennepeper"
            ],
            [
              null,
              "",
              "zeezout uit de molen"
            ]
          ]
        }
      ],
      "stappen": [
        {
          "kop": "Knoflook roosteren",
          "tijd": "20–25 min",
          "timer": 25,
          "timerNaam": "Knoflook roosteren",
          "tekst": "Verwarm de oven voor op 200 °C. Leg de ongepelde knoflooktenen op het bakblik met bakpapier en rooster ze in het midden van de oven tot de schil kleurt en de knoflook binnenin zacht is. Maak intussen de dip."
        },
        {
          "kop": "Dip: knoflook en paprika",
          "tekst": "Pers de verse teen knoflook boven de keukenmachine, zodat hij fijn genoeg is na het mixen. Voeg de geroosterde paprika toe. Paprika uit een pot? Laat hem eerst goed uitlekken en dep hem droog, anders wordt de dip te dun."
        },
        {
          "kop": "Dip: olie, chili en yoghurt",
          "tekst": "Voeg de olijfolie en de chilivlokken toe en mix 10 seconden. Voeg de Griekse yoghurt toe en mix nog 10 seconden."
        },
        {
          "kop": "Dip: feta",
          "tekst": "Verkruimel de feta erboven en mix een laatste keer tot de dip glad en romig is. Niet te lang doordraaien; dan wordt feta korrelig. Zet de dip afgedekt in de koelkast tot het brood klaar is."
        },
        {
          "kop": "Knoflookboter",
          "tekst": "Roer de roomboter los in een kom. Knijp de geroosterde knoflook uit de schil en voeg hem met de peterselie toe. Prak de knoflook fijn en roer alles goed door elkaar. Breng op smaak met cayennepeper en zeezout."
        },
        {
          "kop": "Brood bakken",
          "tijd": "8–10 min",
          "timer": 10,
          "timerNaam": "Knoflookbrood bakken",
          "tekst": "Snijd de ciabatta in plakken en smeer ze royaal in met de knoflookboter. Leg ze op het bakblik en bak ze in het midden van de oven goudbruin en knapperig."
        },
        {
          "kop": "Serveren",
          "tekst": "Schep de dip in een schaal, giet er een scheutje olijfolie over en strooi er eventueel wat extra chilivlokken op. Serveer met het warme knoflookbrood."
        }
      ],
      "tip": "De dip kun je een dag van tevoren maken; afgedekt in de koelkast blijft hij 3 tot 4 dagen goed, maar nooit langer dan de datum van de yoghurt. Invriezen raad ik af. Het brood kun je ook vooraf smeren en koel bewaren; warm het op in een voorverwarmde oven, afgedekt met aluminiumfolie.",
      "lekkerBij": [
        "Een borrelplank met olijven",
        "griekse-witte-koolsalade"
      ]
    },
    {
      "slug": "courgettepannenkoekjes",
      "titel": "Courgettepannenkoekjes met knoflookyoghurt",
      "gang": "hoofdgerecht",
      "keuken": "Grieks",
      "labels": [
        "vegetarisch",
        "snel"
      ],
      "favoriet": false,
      "foto": "courgettepannenkoekjes.jpg",
      "toegevoegd": "2026-11-29",
      "intro": "Knapperige koekjes van geraspte courgette, wortel en feta, met een frisse yoghurtsaus met knoflook en dille. Snel klaar en zonder vlees.",
      "tijd": "± 25 min",
      "porties": 6,
      "portieWoord": [
        "persoon",
        "personen"
      ],
      "onderdelen": [
        {
          "kop": null,
          "items": [
            [
              3,
              "",
              "middelgrote courgettes",
              "± 360 g, grof geraspt"
            ],
            [
              2,
              "",
              "middelgrote wortels",
              "± 240 g, grof geraspt"
            ],
            [
              2,
              "",
              "lente-uitjes",
              "in dunne ringetjes"
            ],
            [
              2,
              "el",
              "verse dille",
              "grof gehakt"
            ],
            [
              2,
              "el",
              "verse bladpeterselie",
              "grof gehakt"
            ],
            [
              200,
              "g",
              "feta",
              "verkruimeld"
            ],
            [
              105,
              "g",
              "bloem"
            ],
            [
              3,
              "",
              "eieren",
              "losgeklopt"
            ],
            [
              0.5,
              "tl",
              "nootmuskaat"
            ],
            [
              1,
              "tl",
              "zoete paprikapoeder"
            ],
            [
              null,
              "naar wens",
              "zonnebloemolie",
              "om ondiep in te bakken"
            ],
            [
              null,
              "naar wens",
              "andijvie en extra dille",
              "om erbij te serveren"
            ],
            [
              null,
              "",
              "zout en peper"
            ],
            [
              null,
              "",
              "zoutvlokken"
            ]
          ]
        },
        {
          "kop": "Voor de knoflookyoghurt",
          "items": [
            [
              280,
              "g",
              "Griekse yoghurt"
            ],
            [
              1,
              "el",
              "citroensap"
            ],
            [
              1,
              "",
              "kleine teen knoflook",
              "fijngeraspt of geperst"
            ],
            [
              1,
              "el",
              "verse dille",
              "grof gehakt"
            ]
          ]
        }
      ],
      "stappen": [
        {
          "kop": "Knoflookyoghurt",
          "tekst": "Roer de yoghurt, het citroensap, de knoflook en de dille door elkaar en maak op smaak met zout en peper. Zet de saus in de koelkast, dan trekt de knoflook er alvast in."
        },
        {
          "kop": "Groente droogknijpen",
          "tekst": "Knijp het vocht uit de geraspte courgette en wortel. Leg de groente daarna tussen keukenpapier en druk stevig aan tot hij echt droog is. Hoe droger de groente, hoe knapperiger de koekjes."
        },
        {
          "kop": "Beslag en vormen",
          "tekst": "Doe de groente in een grote kom met de lente-ui, dille, peterselie, feta, bloem, nootmuskaat, paprikapoeder en eieren. Breng op smaak met zout en peper en meng goed. Vorm met je handen 12 even grote koekjes."
        },
        {
          "kop": "Bakken",
          "tijd": "3 min per kant",
          "timer": 3,
          "timerNaam": "Koekjes omdraaien",
          "tekst": "Verhit een laagje olie in een grote koekenpan op middelhoog vuur. Bak de koekjes in een paar rondes, ongeveer 3 minuten per kant, tot ze goudbruin en gaar zijn. Laat ze uitlekken op keukenpapier."
        },
        {
          "kop": "Serveren",
          "tekst": "Serveer de koekjes met de knoflookyoghurt, wat andijvie en extra dille. Strooi er naar wens een paar zoutvlokken over."
        }
      ],
      "tip": "Geen courgette of wortel in huis? Elke stevige groente uit de koelkast werkt, zoals pompoen of knolselderij. De dille en peterselie kun je ruilen voor koriander, oregano of munt.",
      "lekkerBij": [
        "griekse-witte-koolsalade"
      ]
    },
    {
      "slug": "cevapcici",
      "titel": "Ćevapčići met lepinja en ajvar",
      "gang": "hoofdgerecht",
      "keuken": "Balkan",
      "labels": [
        "barbecue",
        "vooraf",
        "comfortfood"
      ],
      "favoriet": false,
      "foto": "cevapcici.jpg",
      "toegevoegd": "2026-11-29",
      "intro": "Sappige worstjes uit de Balkan met knoflook, in een zelfgebakken lepinja-broodje met ajvar van geroosterde paprika en aubergine. Begin een dag van tevoren: het gehakt moet een nacht trekken.",
      "tijd": "nacht vooraf; op de dag ± 3 uur, waarvan 1 uur werk",
      "porties": 4,
      "portieWoord": [
        "persoon",
        "personen"
      ],
      "benodigdheden": [
        "Ćevapčići-maker (of je handen)",
        "Keukenmachine met deeghaak",
        "Bakplaat met bakpapier"
      ],
      "onderdelen": [
        {
          "kop": "Ćevapčići",
          "items": [
            [
              500,
              "g",
              "half-om-half gehakt",
              "rund en varken, liefst met een hoog vetpercentage"
            ],
            [
              8,
              "",
              "tenen knoflook",
              "gekneusd"
            ],
            [
              50,
              "ml",
              "mineraalwater"
            ],
            [
              10,
              "g",
              "zout"
            ],
            [
              10,
              "g",
              "witte peper"
            ],
            [
              0.5,
              "tl",
              "baking soda"
            ]
          ]
        },
        {
          "kop": "Lepinja",
          "items": [
            [
              500,
              "g",
              "bloem"
            ],
            [
              1,
              "",
              "zakje instantgist"
            ],
            [
              1,
              "tl",
              "suiker"
            ],
            [
              1,
              "tl",
              "bakpoeder"
            ],
            [
              1,
              "tl",
              "zout"
            ],
            [
              150,
              "ml",
              "warme melk"
            ],
            [
              125,
              "ml",
              "warm water"
            ]
          ]
        },
        {
          "kop": "Ajvar",
          "items": [
            [
              3,
              "",
              "rode paprika's"
            ],
            [
              1,
              "",
              "aubergine"
            ],
            [
              1,
              "",
              "teen knoflook",
              "fijngehakt"
            ],
            [
              120,
              "ml",
              "olijfolie"
            ],
            [
              1,
              "",
              "citroen",
              "voor een scheut sap"
            ],
            [
              null,
              "",
              "zout en peper"
            ]
          ]
        },
        {
          "kop": "Toppings",
          "items": [
            [
              1,
              "",
              "rode ui",
              "in halve ringen"
            ],
            [
              2,
              "el",
              "roomkaas"
            ],
            [
              1,
              "el",
              "zure room"
            ]
          ]
        }
      ],
      "stappen": [
        {
          "kop": "Knoflookwater (dag vooraf)",
          "tekst": "Kneus de knoflook en zet hem op in 50 ml kokend mineraalwater. Laat het knoflookwater helemaal afkoelen."
        },
        {
          "kop": "Gehakt kneden",
          "tijd": "10 min",
          "timer": 10,
          "timerNaam": "Gehakt kneden",
          "tekst": "Doe het gehakt in een kom met het zout, de peper en de baking soda. Giet het afgekoelde knoflookwater erbij en kneed alles 10 minuten met je handen. Lang kneden geeft de stevige, verende bite."
        },
        {
          "kop": "Nacht laten trekken",
          "tijd": "minimaal 12 uur",
          "tekst": "Dek de kom af en zet hem minimaal 12 uur in de koelkast. Zo neemt het gehakt de knoflooksmaak goed op."
        },
        {
          "kop": "Lepinjadeeg",
          "tekst": "Doe de bloem, gist, suiker en bakpoeder in de keukenmachine; het zout nog niet. Kneed en voeg beetje bij beetje de melk en het water toe. Voeg na een paar minuten het zout toe en kneed 5 minuten op lage stand en daarna 3 minuten op een hogere stand. Een licht plakkerig deeg is goed."
        },
        {
          "kop": "Eerste keer rijzen",
          "tijd": "45 min",
          "timer": 45,
          "timerNaam": "Deeg rijzen (1)",
          "tekst": "Leg het deeg in een ingevette kom, dek af met folie of een vochtige doek en laat het op een warme plek rijzen."
        },
        {
          "kop": "Groente roosteren voor de ajvar",
          "tijd": "30 min + 10 min",
          "timer": 30,
          "timerNaam": "Paprika en aubergine",
          "tekst": "Verwarm intussen de oven voor op 225 °C. Rooster de paprika's en de aubergine heel een half uur, tot de schil zwart blokken krijgt. Doe ze in een kom, dek af met folie en laat 10 minuten staan; dan laat de schil makkelijk los."
        },
        {
          "kop": "Tweede keer rijzen",
          "tijd": "45 min",
          "timer": 45,
          "timerNaam": "Deeg rijzen (2)",
          "tekst": "Kneed het deeg een paar minuten op een met bloem bestoven werkblad. Leg het terug in de kom, dek af en laat nog een keer rijzen."
        },
        {
          "kop": "Ajvar maken",
          "tekst": "Haal de zwarte schil, de zaadjes en de steeltjes van de geroosterde groente. Prak de groente zo grof of fijn als je wilt. Breng op smaak met zout, peper, de knoflook en een scheut citroensap. Giet de olijfolie er in een dun straaltje bij en blijf roeren."
        },
        {
          "kop": "Broodjes vormen",
          "tijd": "10 + 20 min",
          "tekst": "Verdeel het deeg in bollen van ongeveer 200 gram en laat ze 10 minuten afgedekt rusten. Druk ze wat platter, maak er een klein sneetje in en laat ze nog 20 minuten staan."
        },
        {
          "kop": "Broodjes bakken",
          "tijd": "± 20 min + 10 min rust",
          "timer": 7,
          "timerNaam": "Lepinja op 210 °C",
          "tekst": "Bak de broodjes 5 tot 7 minuten op 210 °C. Zet de oven daarna terug naar 150 °C en bak nog 10 tot 12 minuten. Leg ze onder een schone theedoek en laat ze 10 minuten rusten; zo blijven ze zacht."
        },
        {
          "kop": "Worstjes vormen",
          "tekst": "Vet de ćevapčići-maker in met een beetje olie en vul hem tot iets over de helft. Druk worstjes van 5 tot 6 cm uit. Zonder maker rol je ze met natte handen."
        },
        {
          "kop": "Worstjes bakken",
          "tijd": "2–3 min",
          "timer": 3,
          "timerNaam": "Ćevapčići bakken",
          "tekst": "Bak de worstjes in een hete pan, op de grill of op de barbecue, tot ze aan elke kant een kleurtje hebben. Niet te lang: ćevapčići horen sappig te zijn, niet krokant."
        },
        {
          "kop": "Serveren",
          "tekst": "Meng de roomkaas met de zure room. Snijd de lepinja open, smeer er ajvar en de roomkaas in en vul met de worstjes en de rode ui."
        }
      ],
      "tip": "Gebruik gehakt met een hoog vetpercentage, anders worden de worstjes droog. De baking soda maakt ze luchtig en verend; laat hem niet weg. Ajvar en lepinja kun je ook een dag eerder maken.",
      "lekkerBij": [
        "griekse-witte-koolsalade",
        "grieks-knoflookbrood-fetadip"
      ]
    },
    {
      "slug": "draadjesvlees",
      "titel": "Draadjesvlees met Guinness",
      "gang": "hoofdgerecht",
      "keuken": "Nederlands",
      "labels": [
        "comfortfood",
        "laag-traag"
      ],
      "favoriet": false,
      "foto": "draadjesvlees.jpg",
      "toegevoegd": "2026-11-29",
      "intro": "Oudhollands draadjesvlees dat twee uur zachtjes stooft, met grove mosterd en een scheut Guinness voor een krachtige, volle saus. Je hele huis ruikt ernaar.",
      "tijd": "± 2,5 uur, waarvan 20 minuten werk",
      "porties": 4,
      "portieWoord": [
        "persoon",
        "personen"
      ],
      "benodigdheden": [
        "Braadpan met dikke bodem",
        "Vlamverdeler (aanrader)"
      ],
      "onderdelen": [
        {
          "kop": null,
          "items": [
            [
              1,
              "kg",
              "runderlappen"
            ],
            [
              1,
              "",
              "ui",
              "in grove stukken"
            ],
            [
              2,
              "",
              "laurierblaadjes"
            ],
            [
              250,
              "ml",
              "runderbouillon",
              "1 blokje"
            ],
            [
              330,
              "ml",
              "Guinness",
              "1 flesje"
            ],
            [
              2,
              "el",
              "grove mosterd"
            ],
            [
              0.5,
              "",
              "pakje Croma"
            ],
            [
              null,
              "",
              "peper"
            ]
          ]
        }
      ],
      "stappen": [
        {
          "kop": "Vlees snijden",
          "tekst": "Snijd de runderlappen in iets kleinere stukken, bijvoorbeeld elke lap in vieren. Het vlees krimpt flink tijdens het stoven, dus 1 kilo is minder dan het lijkt."
        },
        {
          "kop": "Aanbraden",
          "tekst": "Laat de Croma in de braadpan bruin worden op vrij hoog vuur, tussen middelhoog en hoog. Bestrooi het vlees met peper en braad het in porties rondom bruin. Bak de ui kort mee."
        },
        {
          "kop": "Blussen",
          "tekst": "Voeg de laurierblaadjes, de bouillon en het bier toe en roer de grove mosterd erdoor. Breng aan de kook."
        },
        {
          "kop": "Stoven",
          "tijd": "± 2 uur",
          "timer": 120,
          "timerNaam": "Draadjesvlees stoven",
          "tekst": "Zet het vuur laag, het liefst op een vlamverdeler, en leg de deksel schuin op de pan. Door het kiertje verdampt vocht en wordt de saus vanzelf dik. Kijk elk kwartier even, keer het vlees en voeg zo nodig een scheutje bouillon toe."
        },
        {
          "kop": "Serveren",
          "tekst": "Het vlees is klaar als het makkelijk uit elkaar valt en de saus dik en glanzend is. Vis de laurierblaadjes eruit en serveer met de saus als jus."
        }
      ],
      "tip": "Een vlamverdeler verdeelt de warmte over de hele bodem, zodat het vlees gelijkmatig gaart en niet aanbrandt. Geen bier in huis? Gebruik dan extra bouillon; je proeft het bier nauwelijks terug, maar het geeft de saus wel kracht.",
      "lekkerBij": [
        "Stamppot of gekookte aardappelen",
        "Rode kool of sperziebonen"
      ]
    },
    {
      "slug": "griekse-pita",
      "titel": "Griekse pita uit de pan",
      "gang": "bijgerecht",
      "keuken": "Grieks",
      "labels": [
        "vegetarisch"
      ],
      "favoriet": false,
      "foto": "griekse-pita.jpg",
      "toegevoegd": "2026-11-29",
      "intro": "Zachte, luchtige pita's met tijm, gebakken in een droge koekenpan. Perfect bij souvlaki, gyros, worstjes of gegrilde groente.",
      "tijd": "± 1 uur 15 min, waarvan 30 minuten werk",
      "porties": 6,
      "portieWoord": [
        "pita",
        "pita's"
      ],
      "benodigdheden": [
        "Deegroller",
        "Grote koekenpan"
      ],
      "onderdelen": [
        {
          "kop": null,
          "items": [
            [
              320,
              "g",
              "bloem",
              "broodbloem; gewone bloem werkt ook"
            ],
            [
              160,
              "ml",
              "volle melk",
              "op kamertemperatuur"
            ],
            [
              80,
              "ml",
              "lauw water"
            ],
            [
              2,
              "tl",
              "gedroogde gist"
            ],
            [
              1,
              "tl",
              "suiker"
            ],
            [
              2,
              "el",
              "olijfolie"
            ],
            [
              1,
              "tl",
              "fleur de sel"
            ],
            [
              1,
              "tl",
              "verse tijmblaadjes",
              "fijngehakt"
            ]
          ]
        },
        {
          "kop": "Om af te maken",
          "items": [
            [
              null,
              "naar wens",
              "tzatziki",
              "om erbij te serveren"
            ],
            [
              null,
              "",
              "olijfolie"
            ],
            [
              null,
              "",
              "extra tijm"
            ]
          ]
        }
      ],
      "stappen": [
        {
          "kop": "Gist laten schuimen",
          "tijd": "5 min",
          "timer": 5,
          "timerNaam": "Gist schuimen",
          "tekst": "Roer de suiker, de gist, het water en de melk door elkaar in een kom. Laat 5 minuten staan tot het mengsel begint te schuimen."
        },
        {
          "kop": "Droge ingrediënten",
          "tekst": "Meng in een tweede kom de bloem, het zout en de gehakte tijm."
        },
        {
          "kop": "Deeg maken",
          "tekst": "Roer de olijfolie door het gistmengsel. Giet het in delen bij de bloem en laat elke portie goed opnemen voordat je de volgende toevoegt."
        },
        {
          "kop": "Kneden",
          "tijd": "4–5 min",
          "tekst": "Leg het deeg op een licht met bloem bestoven werkblad en kneed 4 tot 5 minuten tot het glad is."
        },
        {
          "kop": "Rijzen",
          "tijd": "± 40 min",
          "timer": 40,
          "timerNaam": "Pitadeeg rijzen",
          "tekst": "Leg het deeg in een met olie ingesmeerde kom, dek af met een theedoek en laat het rijzen tot het in volume verdubbeld is."
        },
        {
          "kop": "Uitrollen",
          "tekst": "Zet een koekenpan op middelhoog vuur. Druk de lucht uit het deeg en verdeel het in 6 gelijke stukken. Rol elk stuk op een licht ingevet werkblad uit tot een cirkel van ongeveer 20 cm."
        },
        {
          "kop": "Bakken",
          "tijd": "1–2 min per kant",
          "timer": 2,
          "timerNaam": "Pita omdraaien",
          "tekst": "Bak de pita's een voor een 1 tot 2 minuten per kant, tot ze licht opbollen en vlekjes kleur krijgen. Leg ze op een bord onder een theedoek, dan blijven ze zacht."
        },
        {
          "kop": "Serveren",
          "tekst": "Bestrijk de pita's met een beetje olijfolie, strooi er wat tijm over en serveer ze warm."
        }
      ],
      "tip": "Wil je vooruitwerken? Zet het deeg na het rijzen in de koelkast en rol en bak het de volgende dag. Bak altijd pas direct na het uitrollen.",
      "lekkerBij": [
        "cevapcici",
        "grieks-knoflookbrood-fetadip",
        "Tzatziki"
      ]
    },
    {
      "slug": "fetamousse",
      "titel": "Fetamousse",
      "gang": "bijgerecht",
      "keuken": "Grieks",
      "labels": [
        "vegetarisch",
        "snel",
        "vooraf"
      ],
      "favoriet": false,
      "foto": "fetamousse.jpg",
      "toegevoegd": "2026-11-29",
      "intro": "Luchtige, zoute mousse van geraspte feta en room. Heerlijk als topping op een salade of bij gebakken aardappeltjes.",
      "tijd": "± 10 min",
      "porties": 4,
      "portieWoord": [
        "persoon",
        "personen"
      ],
      "benodigdheden": [
        "Fijne rasp",
        "Garde of mixer",
        "Kom"
      ],
      "onderdelen": [
        {
          "kop": null,
          "items": [
            [
              200,
              "g",
              "feta",
              "liefst Griekse feta uit het vat"
            ],
            [
              200,
              "ml",
              "slagroom",
              "35% vet, goed koud"
            ],
            [
              null,
              "",
              "versgemalen zwarte peper"
            ]
          ]
        }
      ],
      "stappen": [
        {
          "kop": "Feta raspen",
          "tekst": "Rasp de feta boven een kom op de fijne kant van de rasp. Hoe fijner de feta, hoe gladder de mousse."
        },
        {
          "kop": "Room erbij",
          "tekst": "Giet de koude slagroom erbij en draai er flink wat zwarte peper boven. Zout is niet nodig; de feta is zout genoeg."
        },
        {
          "kop": "Opkloppen",
          "tijd": "± 3 min",
          "tekst": "Klop alles met de garde of mixer tot een luchtige, smeuïge mousse. Stop zodra hij zijn vorm houdt, anders wordt hij korrelig."
        },
        {
          "kop": "Serveren",
          "tekst": "Schep de mousse op een salade of serveer hem als dip bij aardappels of pita. Afgedekt blijft hij een dag goed in de koelkast."
        }
      ],
      "tip": "Maak de mousse wat steviger met minder room, of juist zachter als dip met een scheut extra room. Een beetje geraspte citroenschil of gedroogde oregano erdoor maakt hem nog frisser.",
      "lekkerBij": [
        "griekse-pita",
        "Gebakken aardappeltjes",
        "horiatiki"
      ]
    },
    {
      "slug": "horiatiki",
      "titel": "Griekse boerensalade (horiatiki)",
      "gang": "bijgerecht",
      "keuken": "Grieks",
      "labels": [
        "vegetarisch",
        "snel",
        "barbecue"
      ],
      "favoriet": false,
      "foto": "horiatiki.jpg",
      "toegevoegd": "2026-11-29",
      "intro": "De bekendste salade van Griekenland: sappige tomaat, komkommer, paprika, rode ui, olijven en kappertjes met een blok feta, oregano en olijfolie. Het geheim zit in een dressing van honing en rodewijnazijn.",
      "tijd": "± 15 min",
      "porties": 4,
      "portieWoord": [
        "persoon",
        "personen"
      ],
      "onderdelen": [
        {
          "kop": null,
          "items": [
            [
              2,
              "",
              "rijpe tomaten"
            ],
            [
              1,
              "",
              "kleine komkommer"
            ],
            [
              0.5,
              "",
              "groene paprika"
            ],
            [
              0.5,
              "",
              "ui",
              "liefst rode"
            ],
            [
              50,
              "g",
              "olijven",
              "Kalamata"
            ],
            [
              20,
              "g",
              "kappertjes"
            ],
            [
              150,
              "g",
              "feta",
              "in één blok of grove stukken"
            ],
            [
              1,
              "el",
              "gedroogde oregano"
            ],
            [
              4,
              "el",
              "olijfolie",
              "extra vierge"
            ]
          ]
        },
        {
          "kop": "Voor de dressing",
          "items": [
            [
              3,
              "el",
              "rodewijnazijn",
              "witte wijnazijn kan ook"
            ],
            [
              1,
              "el",
              "honing"
            ],
            [
              null,
              "",
              "zout en peper"
            ]
          ]
        },
        {
          "kop": "Om erbij te serveren",
          "items": [
            [
              null,
              "naar wens",
              "brood",
              "om de saus op te dippen"
            ]
          ]
        }
      ],
      "stappen": [
        {
          "kop": "Tomaten",
          "tekst": "Halveer de tomaten, snijd het kroontje eruit en snijd ze in stukken. Doe ze in een grote kom en bestrooi met zout."
        },
        {
          "kop": "Honingdressing",
          "tekst": "Roer in een kommetje de honing los in 2 eetlepels azijn tot de honing is opgelost. Schep dit door de tomaten."
        },
        {
          "kop": "Groente",
          "tekst": "Schil de komkommer (of laat de schil eraan) en snijd hem in halve maantjes. Snijd de paprika in smalle reepjes. Doe beide bij de tomaten."
        },
        {
          "kop": "Ui",
          "tekst": "Snijd de ui in flinterdunne ringen en meng ze in een apart kommetje met de laatste eetlepel azijn. Zo wordt de ui zachter van smaak. Doe de ui bij de salade."
        },
        {
          "kop": "Afmaken",
          "tekst": "Voeg de kappertjes en olijven toe, leg de feta erop en bestrooi met oregano en peper. Sprenkel de olijfolie erover en serveer met brood."
        }
      ],
      "tip": "Gebruik de rijpste tomaten die je kunt vinden; daar staat of valt deze salade mee. Het sap onderin de kom is het lekkerste deel: dip het op met brood.",
      "lekkerBij": [
        "cevapcici",
        "griekse-pita",
        "Alles van de barbecue"
      ]
    },
    {
      "slug": "balkan-kippensoep",
      "titel": "Balkan kippensoep (domaća pileća supa)",
      "gang": "soep",
      "keuken": "Balkan",
      "labels": [
        "comfortfood",
        "laag-traag"
      ],
      "favoriet": false,
      "foto": "balkan-kippensoep.jpg",
      "toegevoegd": "2026-11-29",
      "intro": "Heldere, krachtige kippensoep zoals hij op de Balkan bij elke zondagse lunch op tafel staat: lang getrokken van kippendijen en soepgroente, gezeefd en afgemaakt met fijne vermicelli.",
      "tijd": "± 2,5 uur, waarvan 20 minuten werk",
      "porties": 6,
      "portieWoord": [
        "persoon",
        "personen"
      ],
      "benodigdheden": [
        "Grote soeppan",
        "Zeef",
        "Tweede pan"
      ],
      "onderdelen": [
        {
          "kop": "Bouillon",
          "items": [
            [
              6,
              "",
              "kippendijen",
              "met bot en vel"
            ],
            [
              4,
              "l",
              "koud water"
            ],
            [
              1,
              "",
              "middelgrote ui",
              "gepeld, heel"
            ],
            [
              3,
              "",
              "wortels"
            ],
            [
              100,
              "g",
              "knolselderij"
            ],
            [
              null,
              "naar wens",
              "bloemkool, paprika en een koolblad"
            ],
            [
              null,
              "",
              "zwarte peperkorrels"
            ],
            [
              null,
              "",
              "zout of Vegeta"
            ]
          ]
        },
        {
          "kop": "Afmaken",
          "items": [
            [
              null,
              "naar wens",
              "fijne soepvermicelli",
              "een flinke handvol"
            ]
          ]
        }
      ],
      "stappen": [
        {
          "kop": "Kip opzetten",
          "tekst": "Leg de kippendijen in de soeppan en giet het koude water erop. Breng langzaam aan de kook en schep het schuim eraf dat bovenkomt. Zo blijft de bouillon helder."
        },
        {
          "kop": "Groente erbij",
          "tekst": "Voeg de ui, wortels, knolselderij en eventueel bloemkool, paprika en een koolblad toe, samen met een paar peperkorrels."
        },
        {
          "kop": "Laten trekken",
          "tijd": "± 2 uur",
          "timer": 120,
          "timerNaam": "Kippensoep trekken",
          "tekst": "Zet het vuur laag, leg de deksel op de pan en laat de soep zachtjes trekken. Niet hard laten koken; dan wordt de bouillon troebel."
        },
        {
          "kop": "Zeven",
          "tekst": "Zeef de bouillon in een tweede pan. Houd de wortels apart en snijd ze in plakjes of blokjes. Pluk het kippenvlees van de botten als je het in de soep wilt. Breng de bouillon op smaak met zout of Vegeta."
        },
        {
          "kop": "Vermicelli",
          "tijd": "± 5 min",
          "timer": 5,
          "timerNaam": "Vermicelli koken",
          "tekst": "Breng de bouillon weer aan de kook en kook de vermicelli erin gaar."
        },
        {
          "kop": "Serveren",
          "tekst": "Doe de wortel en eventueel de kip terug in de soep en serveer gloeiend heet."
        }
      ],
      "tip": "Kook de vermicelli alleen in de soep die je meteen opeet; in de koelkast zuigen ze alle bouillon op. Bewaar de rest van de bouillon apart, dan heb je ook een basis voor sauzen zoals de kip-paprikasch.",
      "lekkerBij": [
        "Vers brood",
        "Een scheutje citroensap of verse peterselie"
      ]
    },
    {
      "slug": "groentesoep",
      "titel": "Heldere groentesoep",
      "gang": "soep",
      "keuken": "Nederlands",
      "labels": [
        "snel",
        "comfortfood"
      ],
      "favoriet": false,
      "foto": "groentesoep.jpg",
      "toegevoegd": "2026-11-29",
      "intro": "Snelle, heldere soep van zeer fijn gesneden soepgroente in runderbouillon. In een half uur op tafel. De vermicelli kook ik apart, zodat de soep helder blijft.",
      "tijd": "± 30 min",
      "porties": 4,
      "portieWoord": [
        "persoon",
        "personen"
      ],
      "benodigdheden": [
        "Soeppan",
        "Steelpannetje en vergiet (voor de vermicelli)"
      ],
      "onderdelen": [
        {
          "kop": null,
          "items": [
            [
              2,
              "l",
              "water"
            ],
            [
              2,
              "",
              "runderbouillonblokjes",
              "of groentebouillon"
            ],
            [
              2,
              "",
              "wortels"
            ],
            [
              150,
              "g",
              "knolselderij"
            ],
            [
              1,
              "",
              "prei"
            ],
            [
              1,
              "",
              "ui"
            ],
            [
              0.5,
              "",
              "bos verse peterselie"
            ]
          ]
        },
        {
          "kop": "Optioneel",
          "items": [
            [
              null,
              "naar wens",
              "soepvermicelli"
            ]
          ]
        }
      ],
      "stappen": [
        {
          "kop": "Bouillon",
          "tekst": "Breng het water aan de kook en los de bouillonblokjes erin op. Ik gebruik bij voorkeur runderbouillon."
        },
        {
          "kop": "Groente snijden",
          "tekst": "Snijd de wortels, prei en ui zeer fijn en de knolselderij in kleine blokjes. Hak de peterselie fijn, maar houd die apart. Hoe fijner je snijdt, hoe sneller de soep klaar is en hoe mooier hij eruitziet."
        },
        {
          "kop": "Groente koken",
          "tijd": "15 min",
          "timer": 15,
          "timerNaam": "Groentesoep",
          "tekst": "Doe alle groente behalve de peterselie in de bouillon en laat 15 minuten zachtjes koken."
        },
        {
          "kop": "Peterselie",
          "tijd": "2–3 min",
          "tekst": "Voeg de peterselie toe en laat nog een paar minuten meekoken. Zet daarna het vuur uit."
        },
        {
          "kop": "Vermicelli (optioneel)",
          "tijd": "± 5 min",
          "timer": 5,
          "timerNaam": "Vermicelli koken",
          "tekst": "Kook de vermicelli in een apart steelpannetje gaar. Giet af en spoel kort met water om het zetmeel eraf te halen. Roer de vermicelli pas door de soep als het vuur uit is; zo blijft de soep helder."
        }
      ],
      "tip": "Maak de soep vegetarisch door groentebouillon te gebruiken. Wil je hem voller? Kook een merg- of soepbeentje mee met de bouillon.",
      "lekkerBij": [
        "Vers brood"
      ]
    },
    {
      "slug": "geroosterde-paprikasoep",
      "titel": "Geroosterde paprikasoep",
      "gang": "soep",
      "keuken": "Mediterraan",
      "labels": [
        "vegetarisch",
        "comfortfood"
      ],
      "favoriet": false,
      "foto": "geroosterde-paprikasoep.jpg",
      "toegevoegd": "2026-11-29",
      "intro": "Fluweelzachte soep van in de oven geroosterde paprika, tomaat, ui en knoflook met laurier en tijm. Het roosteren geeft een diepe, zoete smaak. Met een chilipeper erbij wordt hij lekker pittig.",
      "tijd": "± 50 min, waarvan 15 minuten werk",
      "porties": 4,
      "portieWoord": [
        "persoon",
        "personen"
      ],
      "benodigdheden": [
        "Ovenschaal",
        "Blender of staafmixer",
        "Bolzeef"
      ],
      "onderdelen": [
        {
          "kop": null,
          "items": [
            [
              3,
              "",
              "rode paprika's"
            ],
            [
              12,
              "",
              "pomodoritomaten",
              "bijvoorbeeld romatomaten"
            ],
            [
              3,
              "",
              "uien"
            ],
            [
              6,
              "",
              "teentjes knoflook"
            ],
            [
              3,
              "",
              "verse laurierblaadjes"
            ],
            [
              9,
              "",
              "takjes tijm"
            ],
            [
              75,
              "ml",
              "olijfolie"
            ],
            [
              300,
              "ml",
              "krachtige runder- of groentebouillon"
            ],
            [
              null,
              "naar wens",
              "kookroom of crème fraîche",
              "een scheutje"
            ],
            [
              null,
              "naar wens",
              "jalapeño of chilipeper",
              "met pitjes, voor een pittige soep"
            ],
            [
              null,
              "",
              "zeezout en versgemalen peper"
            ]
          ]
        }
      ],
      "stappen": [
        {
          "kop": "Oven voorverwarmen",
          "tekst": "Verwarm de oven voor op 200 °C."
        },
        {
          "kop": "Groente snijden",
          "tekst": "Halveer de paprika's in de lengte, verwijder de zaadlijsten en snijd ze in grove stukken. Snijd de tomaten in parten. Pel en halveer de uien en snijd ze in halve ringen. Pel en halveer de knoflook. Wil je een pittige soep, halveer dan ook de chilipeper en laat de pitjes erin."
        },
        {
          "kop": "Roosteren",
          "tijd": "25–30 min",
          "timer": 30,
          "timerNaam": "Groente roosteren",
          "tekst": "Leg de paprika, tomaten, ui, knoflook, eventueel de chilipeper, laurier en tijm in een ovenschaal. Bestrooi licht met zeezout en besprenkel met de olijfolie. Rooster tot alles zacht en licht gekleurd is."
        },
        {
          "kop": "Pureren",
          "tekst": "Haal de tijm en de laurier uit de ovenschaal. Doe de groente met al het vocht in de blender, voeg de bouillon toe en pureer fijn."
        },
        {
          "kop": "Zeven en afmaken",
          "tekst": "Schenk de soep door een bolzeef in een pan, zodat de velletjes achterblijven. Laat eventueel nog wat inkoken. Breng op smaak met zeezout en versgemalen peper en maak af met een scheutje kookroom of crème fraîche."
        }
      ],
      "tip": "Gebruik groentebouillon voor een vegetarische soep. Druk de groente goed door de zeef; daar zit de meeste smaak.",
      "lekkerBij": [
        "griekse-pita",
        "fetamousse",
        "Vers brood"
      ]
    },
    {
      "slug": "aardappelkroketjes",
      "titel": "Aardappelkroketjes",
      "gang": "bijgerecht",
      "keuken": "Nederlands",
      "labels": [
        "vegetarisch",
        "vooraf"
      ],
      "favoriet": false,
      "foto": "aardappelkroketjes.jpg",
      "toegevoegd": "2026-11-29",
      "intro": "Zelfgemaakte kroketjes van aardappelpuree met nootmuskaat, krokant gefrituurd in paneermeel. Feestelijk bij een stuk vlees, zoals varkenshaas of draadjesvlees.",
      "tijd": "± 1 uur 15 min",
      "porties": 6,
      "portieWoord": [
        "persoon",
        "personen"
      ],
      "benodigdheden": [
        "Aardappelpers",
        "Diepe pan of frituurpan",
        "Thermometer (handig)"
      ],
      "onderdelen": [
        {
          "kop": "Aardappeldeeg",
          "items": [
            [
              1,
              "kg",
              "aardappels",
              "kruimig"
            ],
            [
              2,
              "",
              "eidooiers"
            ],
            [
              110,
              "g",
              "bloem",
              "plus wat extra om te rollen"
            ],
            [
              35,
              "g",
              "maizena"
            ],
            [
              null,
              "",
              "zout"
            ],
            [
              null,
              "",
              "nootmuskaat"
            ]
          ]
        },
        {
          "kop": "Paneren en frituren",
          "items": [
            [
              2,
              "",
              "eiwitten",
              "van dezelfde eieren"
            ],
            [
              150,
              "g",
              "paneermeel"
            ],
            [
              1,
              "l",
              "frituurolie"
            ]
          ]
        }
      ],
      "stappen": [
        {
          "kop": "Aardappels koken",
          "tijd": "± 20 min",
          "timer": 20,
          "timerNaam": "Aardappels koken",
          "tekst": "Was de aardappels en kook ze met schil in water gaar. Giet af, laat iets afkoelen en schil ze."
        },
        {
          "kop": "Aardappeldeeg",
          "tekst": "Pers de nog warme aardappels door de aardappelpers in een kom. Splits de eieren en houd het eiwit apart. Voeg de eidooiers, bloem, maizena, zout en nootmuskaat toe en kneed snel tot een deeg. Niet te lang kneden, anders wordt het deeg taai."
        },
        {
          "kop": "Kroketjes vormen",
          "tekst": "Verdeel het deeg in vier stukken en rol elk stuk op een met bloem bestoven werkblad uit tot een rol van ongeveer 1,5 cm dik. Snijd de rollen in stukken van 3 à 4 cm en vorm er kroketjes van."
        },
        {
          "kop": "Paneren",
          "tekst": "Klop de eiwitten los. Haal de kroketjes eerst door het eiwit en daarna door het paneermeel."
        },
        {
          "kop": "Frituren",
          "tijd": "5–6 min per portie",
          "timer": 6,
          "timerNaam": "Kroketjes frituren",
          "tekst": "Verhit de frituurolie in een diepe pan of brede pot tot 160 °C. Frituur de kroketjes in porties goudbruin en gaar. Laat ze uitlekken op keukenpapier."
        }
      ],
      "tip": "Frituur in kleine porties, anders zakt de temperatuur van de olie en worden de kroketjes vet. Gepaneerde kroketjes kun je een paar uur van tevoren maken en afgedekt in de koelkast bewaren.",
      "lekkerBij": [
        "draadjesvlees",
        "Varkenshaas"
      ]
    }
  ]
};
