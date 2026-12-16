import { isAfter, isBefore, isEqual, parse, sub } from "date-fns";
import type { Question, RegistrationQuestion, IconOption } from "./types";

// Generate full month names
const months = Array.from({ length: 12 }, (_, i) => {
  const date = new Date("2024-01-01");
  date.setMonth(i);
  return date.toLocaleString("default", { month: "long" });
});

export const appConfig = {
  answerMaxLength: 600,
};

export const quiz: { title: string; questions: Question[] } = {
  title: "",
  questions: [
    {
      id: 1,
      question: "Która przyprawa nadaje potrawom ostry, piekący smak?",
      answers: [
        { id: "A", answer: "Cynamon", correct: false },
        { id: "B", answer: "Papryka słodka", correct: false },
        { id: "C", answer: "Chilli", correct: true },
        { id: "D", answer: "Wanilia", correct: false },
      ],
    },
    {
      id: 2,
      question: "Do jakiego rodzaju potrawy najczęściej używamy terminu \"al dente\"?",
      answers: [
        { id: "A", answer: "Mięso", correct: false },
        { id: "B", answer: "Warzywa", correct: false },
        { id: "C", answer: "Zupy", correct: false },
        { id: "D", answer: "Makaron", correct: true },
      ],
    },
    {
      id: 3,
      question: "Które z tych narzędzi kuchennych służy do ubijania białek na sztywną pianę?",
      answers: [
        { id: "A", answer: "Trzepaczka", correct: true },
        { id: "B", answer: "Szpatułka", correct: false },
        { id: "C", answer: "Wałek do ciasta", correct: false },
        { id: "D", answer: "Nóż szefa kuchni", correct: false },
      ],
    },
  ],
};

export const coRegistrationQuestions: RegistrationQuestion[] = [
  {
    type: "inputs",
    props: {
      postalCode: { prop: "prop8", inisTrack: "cpl_adres_kod" },
      city: { prop: "prop9", inisTrack: "cpl_adres_miejscowosc" }
    },
    filter: () => true,
  },
  {
    type: "inputs",
    props: {
      street: { prop: "prop5", inisTrack: "cpl_adres_ulica" },
      houseNumber: { prop: "prop6", inisTrack: "cpl_adres_ulica_numer" },
      apartmentNumber: { prop: "prop7", inisTrack: "cpl_adres_ulica_numer" }
    },
    filter: () => true,
  },
   {
    type: "radio",
    question: "Umawiamy jazdy testowe topowych marek, która z nich trafia w Twój gust?",
    prop: "prop49",
    filter: (consents) => true,
    options: ["Hyundai", "Nissan", "KIA", "Audi", "ŠKODA", "Toyota", "Mazda", "Ford", "Marki chińskie", "samochód elektryczny", "nie jestem zainteresowany/a"], 
},
  {
    type: "radio",
    question: "Nasz konsultant zadzwoni do Ciebie w celu przekazania dalszych szczegółów - czy potwierdzasz chęć zapisu?",
    prop: "prop56",
    filter: (consents, user, answers) =>
      typeof answers?.prop49 === 'string' && answers.prop49.toLowerCase() !== "nie jestem zainteresowany/a",
    options: ["tak", "nie"],
  },
  {
    type: "radio",
    question: "Szukasz rozrywki bez ograniczeń? 🎬 Odkryj pakiety nowoczesnej TV od Play 📺",
    prop: "prop77",
    filter: (consents) => false,
    options: ["odkryj teraz", "nie, dziękuję"], 
},
    {
    type: "select",
    question: "Kiedy kończy Ci się umowa z operatorem GSM?",
    prop: "prop66",
    filter: (consents) => false // ["prop22", "prop26", "prop27"].every((c) => true),
    //options: [...months, "mam telefon na kartę", "mam umowę na czas nieokreślony", "nie pamiętam"],
    //inisTrack: "cpl_coreg_2_GSM",
  },
	{
        type: "radio",
        question: 'Chcesz mieć jedną miesięczną ratę zamiast kilku? Powiedz co chcesz połączyć:',
        prop: 'prop91',
        filter: (consents, user, data) => true,
        options: ['chwilówki', 'raty bankowe', 'nie jestem zainteresowany'],
    },
  {
    type: "radio",
    question:
      'Lekarze bez Granic to niezależna medyczna organizacja humanitarna niosąca pomoc przy konfliktach zbrojnych, epidemiach, katastrofach naturalnych.<br>Które działania Lekarzy bez Granic chcesz wesprzeć?:',
    prop: "prop70",
    filter: () => true,
    class: "in-row-images-3",
    options: [
      { label: "leczenie niedożywienia", img: "/img/image39.jpg" },
      { label: "dostęp do opieki okołoporodowej", img: "/img/image31.jpg" },
      { label: "pomoc pokrzywdzonym w konfliktach zbrojnych", img: "/img/image8.jpg" },
      { label: "pomoc pokrzywdzonym na skutek katastrof naturalnych", img: "/img/image16.jpg" },
      { label: "walka z chorobami zakaźnymi np. gruźlicą", img: "/img/image6.jpg" },
      { label: "nie jestem zainteresowana/y", img: "/img/image36.jpg" },
    ],
    inisTrack: "cpl_coreg_4_LBG",
  },
	 {
    type: "radio",
    question: "Szukasz oszczędności? Która z aktualnych okazji telekomunikacyjnych interesuje Cię najbardziej?",
    prop: "prop81",
    class: "grid-cols-1",
    filter: () => true,
    options: [
            {
        value: 'chcę abonament za 0 zł przez 5 miesięcy od Orange',
        label: 'chcę abonament za 0 zł przez 5 miesięcy od <span style="color:#FF7900"> Orange</span>',
      },
      {
        value: 'chcę smartfona 400 zł taniej od T-Mobile',
        label: 'chcę smartfona 400 zł taniej od <span style="color:#E20074"> T-Mobile</span>',
      },
	{
        value: 'chcę płacić mniej za abonament',
        label: 'chcę płacić mniej za abonament',
      },
      { value: 'dziękuję, nie chcę oszczędzać', label: 'dziękuję, nie chcę oszczędzać' },
    ],
  },
  {
    type: "radio",
    question:
      'UNICEF od 79 lat ratuje życie dzieciom w ponad 190 krajach.<br>Które z działań UNICEF chce Pani/Pan wesprzeć?',
    prop: "prop92",
    filter: () => false,
    class: "in-row-images-3",
    options: [
      { label: "walka z niedożywieniem", img: "/img/image46.jpg" },
      { label: "dostarczanie czystej wody", img: "/img/image47.jpg" },
      { label: "dostęp do opieki medycznej", img: "/img/image48.jpg" },
      { label: "wsparcie psychologiczne", img: "/img/image49.jpg" },
      { label: "dostęp do edukacji", img: "/img/image50.jpg" },
      { label: "nie jestem zainteresowana/y", img: "/img/image51.jpg" },
    ],
    inisTrack: "cpl_coreg_unicef",
  },
  {
    type: "radio",
    question:
      "Fundacja Dr Clown od 26 lat niesie pomoc dzieciom w 170 szpitalach i placówkach specjalnych w Polsce. Który z obszarów chcesz wesprzeć?",
    prop: "prop89",
    filter: () => false,
    class: "in-row-images-3",
    options: [
      { label: "terapia śmiechem i zabawą dla dzieci", img: "/img/image40.jpg" },
      { label: "mobilny gabinet Dr Clowna (oswajanie dzieci ze szpitalem)", img: "/img/image41.jpg" },
      { label: "dogoterapia (terapia przez zajęcia z psami)", img: "/img/image42.jpg" },
      { label: "wsparcie dla seniorów i dorosłych", img: "/img/image43.jpg" },
      { label: "tworzenie kącików zabaw", img: "/img/image44.jpg" },
      { label: "nie jestem zainteresowana/y", img: "/img/image45.jpg" },
    ],
  },
   {
    type: "radio",
    question: "Czy wiesz, że możesz dostać gotówkę za samochód i nadal nim jeździć bez żadnych ograniczeń?",
    filter: (consents) => false,
    class: "in-row1",
    prop: "prop95",
    options: [
      "chętnie sprawdzę ile gotówki mogę otrzymać za moje auto",
      "nie interesuje mnie ten temat"
    ]
  },
    {
    type: "radio",
    question: "Czy Twoje auto ma mniej niż 15 lat?",
    prop: "prop96",
    filter: (consents, user, answers) => answers?.prop95 === "chętnie sprawdzę ile gotówki mogę otrzymać za moje auto",
    class: "in-row1",
    options: [
      "tak",
      "nie",
      "nie pamiętam"
    ]
  },
    {
    type: "radio",
    question: "Czy Twój samochód ma przebieg poniżej 300 tysięcy kilometrów?",
    prop: "prop97",
    filter: (consents, user, answers) => answers?.prop96 === "tak" || answers?.prop96 === "nie pamiętam",
    class: "in-row1",
    options: [
      "tak",
      "nie",
      "nie wiem"
    ]
  },
	  {
    type: "radio",
    question: "Czy posiadasz lub spłacałeś/aś w przeszłości jeden z poniższych kredytów?",
    prop: "prop40",
    filter: (consents) => true,
    options: ["tak, we frankach szwajcarskich", "tak, w euro", "tak, kredyt hipoteczny w złotówkach", "tak, pożyczkę / kredyt gotówkowy w złotówkach", "nie posiadam takich kredytów"],
  },
  {
        type: "radio",
        question: 'Chcesz bezpłatnie sprawdzić swój poziom angielskiego i poznać ofertę Tutlo? 🗽🌍💂',
        prop: 'prop39',
        filter: (consents, user, data) => true,
        options: ['tak, chcę sprawdzić swój angielski', 'chcę otrzymać informację o aktualnych promocjach', 'nie jestem zainteresowany'],
        inisTrack: 'cpl_profilowe_5_jezyk'
    },
	  {
        type: "radio",
        question: 'Potrzeba dodatkowej gotówki? Weź nawet 250 000 zł w Alior Banku, RRSO 9,15%',
        prop: 'prop86',
        filter: (consents, user, data) => true,
        options: ['sprawdzam szczegóły', 'chcę wiedzieć więcej', 'nie potrzebuję pożyczki'],
        legal: {
            preview: "Rzeczywista Roczna Stopa Oprocentowania (RRSO) pożyczki gotówkowej wynosi 9,15%; całkowita kwota pożyczki: 41 800 zł; całkowita kwota do zapłaty: 50 262,49 zł; oprocentowanie stałe: 8,79%; całkowity koszt pożyczki: 8462,49 zł, w tym prowizja: 0 zł (0%), odsetki: 8462,49 zł; 51 miesięcznych rat, w tym 50 równych rat w wysokości 985,55 zł, ostatnia rata: 984,99 zł. Kalkulacja została dokonana na 15.03.2026 r. na reprezentatywnym przykładzie.",
            more: "Okres kredytowania od 3 miesięcy do 10 lat. Z oferty specjalnej mogą skorzystać klienci indywidualni, którzy nie posiadali w Alior Banku pożyczek gotówkowych lub kredytów konsolidacyjnych w żadnym z 36 miesięcy poprzedzających miesiąc złożenia wniosku. Z oferty można skorzystać tylko raz. Ostateczne warunki kredytowania zależą od zdolności kredytowej klienta, kwoty pożyczki, okresu kredytowania, daty wypłaty pożyczki, daty płatności pierwszej raty oraz wymaganych przez bank zabezpieczeń. Taryfa opłat i prowizji Alior Banku SA dla Klientów Indywidualnych jest dostępna w placówkach i na stronie internetowej banku. Wyliczenia kalkulatora mają charakter szacunkowy, opierają się na parametrach z reprezentatywnego przykładu i nie stanowią oferty kredytowej w rozumieniu art. 66 §1 Kodeksu cywilnego.\n\nAlior Bank SA, ul. Chmielna 69, 00-801 Warszawa, Sąd Rejonowy dla m.st. Warszawy w Warszawie, XIII Wydział Gospodarczy, KRS: 0000305178, REGON: 141387142, NIP: 1070010731, kapitał zakładowy: 1 305 539 910 zł (opłacony w całości).",
        },
	  },
	{
        type: "radio",
        question: 'Co daje Ci największe poczucie spokoju o przyszłość swoją i Twoich bliskich?',
        prop: 'prop72',
        filter: (consents, user, data) => true,
        options: ['aktywna polisa na życie, którą już posiadam', 'dopiero szukam dobrego zabezpieczenia', 'chcę dowiedzieć się, ile kosztuje taka ochrona', 'nie zastanawiam się nad tym teraz'],
        inisTrack: 'cpl_polsatbox'
    },
	{
        type: "radio",
        question: 'Chcesz bezpłatnie sprawdzić, ile zaoszczędzisz na ubezpieczeniu swojego domu lub mieszkania w Generali?',
        prop: 'prop98',
        filter: (consents, user, data) => false,
        options: ['tak, chcę porozmawiać ze specjalistą i poznać ofertę dla mojej nieruchomości', 'nie, dziękuję – mam już odpowiednie ubezpieczenie'],
       
    },
   {
    type: "radio",
    question: "📱Abonament już od 25 zł miesięcznie i 3 miesiące ZA DARMO - brzmi dobrze?",
    prop: "prop87",
    filter: (consents) => false,
    options: ["tak, chcę dowiedzieć się więcej", "nie, nie interesuje mnie to"],
  },
	  {
        type: "radio",
        question: 'Mamy dla Ciebie bonus: darmowe miesiące telewizji w Polsat Box! Chcesz poznać szczegóły?',
        prop: 'prop90',
        filter: (consents, user, data) => false,
        options: ['tak, poproszę o ofertę', 'nie, nie potrzebuję telewizji'],
        inisTrack: 'cpl_polsatbox'
    },
  {
        type: "radio",
        question: 'Potrzeba dodatkowej gotówki? Weź nawet 250 000 zł w Alior Banku, RRSO 9,15%',
        prop: 'prop86',
        filter: (consents, user, data) => true,
        options: ['sprawdzam szczegóły', 'chcę wiedzieć więcej', 'nie potrzebuję pożyczki'],
        legal: {
            preview: "Rzeczywista Roczna Stopa Oprocentowania (RRSO) pożyczki gotówkowej wynosi 9,15%; całkowita kwota pożyczki: 41 800 zł; całkowita kwota do zapłaty: 50 262,49 zł; oprocentowanie stałe: 8,79%; całkowity koszt pożyczki: 8462,49 zł, w tym prowizja: 0 zł (0%), odsetki: 8462,49 zł; 51 miesięcznych rat, w tym 50 równych rat w wysokości 985,55 zł, ostatnia rata: 984,99 zł. Kalkulacja została dokonana na 15.03.2026 r. na reprezentatywnym przykładzie.",
            more: "Okres kredytowania od 3 miesięcy do 10 lat. Z oferty specjalnej mogą skorzystać klienci indywidualni, którzy nie posiadali w Alior Banku pożyczek gotówkowych lub kredytów konsolidacyjnych w żadnym z 36 miesięcy poprzedzających miesiąc złożenia wniosku. Z oferty można skorzystać tylko raz. Ostateczne warunki kredytowania zależą od zdolności kredytowej klienta, kwoty pożyczki, okresu kredytowania, daty wypłaty pożyczki, daty płatności pierwszej raty oraz wymaganych przez bank zabezpieczeń. Taryfa opłat i prowizji Alior Banku SA dla Klientów Indywidualnych jest dostępna w placówkach i na stronie internetowej banku. Wyliczenia kalkulatora mają charakter szacunkowy, opierają się na parametrach z reprezentatywnego przykładu i nie stanowią oferty kredytowej w rozumieniu art. 66 §1 Kodeksu cywilnego.\n\nAlior Bank SA, ul. Chmielna 69, 00-801 Warszawa, Sąd Rejonowy dla m.st. Warszawy w Warszawie, XIII Wydział Gospodarczy, KRS: 0000305178, REGON: 141387142, NIP: 1070010731, kapitał zakładowy: 1 305 539 910 zł (opłacony w całości).",
        },
  {
    type: "radio",
    question: "Czy wiesz, że już od 1,30 zł dziennie możesz zabezpieczyć swoją przyszłość?",
    prop: "prop83",
    filter: () => false,
    options: ["brzmi świetnie - poproszę o więcej informacji", "nie interesuje mnie to"],
    inisTrack: "cpl_ubezpieczenie",
  },  
  {
        type: "radio",
        question: 'Szybki Internet za mniej niż 40 zł/mies. z gwarancją ceny na 2 lata - brzmi dobrze?',
        prop: 'prop82',
        filter: (consents, user, data) => false,
        options: ['tak, proszę o kontakt eksperta', 'nie, mój Internet jest ok'],
        inisTrack: 'cpl_orange_swiatlowod'
    },
   {
    type: "radio",
    question:
      "Fundacja Dr Clown od 26 lat niesie pomoc dzieciom w 170 szpitalach i placówkach specjalnych w Polsce. Który z obszarów chce Pani wesprzeć?",
    prop: "prop89",
    filter: (consents, user) => false  
     // const today = new Date();
     // const minDate = sub(today, { years: 69 });
     // const maxDate = sub(today, { years: 35 });
     // const date = parse(user.dob as string, "dd-MM-yyyy", new Date());
    //  return (
    //    date.toString() !== "Invalid Date" &&
      //  (isAfter(date, minDate) || isEqual(date, minDate)) &&
     //  (isBefore(date, maxDate) || isEqual(date, maxDate))
    },
  {
    type: "radio",
    question: "Czy kiedykolwiek brałeś/aś chwilówkę lub pożyczkę w banku?",
    prop: "prop40",
    filter: () => false,
    options: ["tak, kredyt gotówkowy w banku", "tak, pożyczkę chwilówkę", "nie, ale rozważam to", "nie i nie zamierzam brać pożyczek"],
    inisTrack: "cpl_profilowe_6_kredyt",
  },
  {
    type: "radio", 
    question: "Kiedy kończy Ci się ubezpieczenie OC samochodu?",
    prop: "prop65",
    filter: (consents) => false, //["prop22", "prop26", "prop27"].every((c) => consents.includes(c)),
    options: [
      "styczeń", "luty", "marzec", 
      "kwiecień", "maj", "czerwiec", 
      "lipiec", "sierpień", "wrzesień", 
      "październik", "listopad", "grudzień", "nie mam auta", "nie wiem"],
    inisTrack: "cpl_coreg_1_OC",
  },
  {
    type: "radio",
    question: "Chcesz płacić niższe rachunki za prąd w swoim domu? Sprawdź na jakie dotacje do fotowoltaiki możesz liczyć.",
    prop: "prop74",
    filter: () => false,
    inisTrack: "cpl_coreg_9_fotowoltaika",
    options: [
      { label: "nie, dziękuję – nie chcę kontaktu" },
      { label: "tak, proszę o telefon i więcej szczegółów" },
      { label: "mam już fotowoltaikę" },
    ] as IconOption[],
  },
  {
    type: "radio",
    question: "Chcesz, żeby Twoja fotowoltaika znów zarabiała?",
    prop: "prop78",
    filter: (consents, user, answers) => answers?.prop74 === "mam już fotowoltaikę",
    //inisTrack: "cpl_coreg_magazyn_energii",
    options: [
      "chcę dowiedzieć się więcej o magazynie energii",
      "nie, nie chcę",
    ],
  },
  {
    type: "radio",
    question: "Jakie jest źródło Twojego dochodu?",
    prop: "prop68",
    filter: (consents) => false, // ["prop22", "prop26", "prop27"].every((c) => consents.includes(c)),
    options: ["umowa o pracę", "umowa zlecenie/dzieło", "emerytura/renta", "zasiłek", "własna działalność", "inne", "brak dochodu"],
    inisTrack: "cpl_coreg_3_B2B",
  },
  {
    type: 'component',
    component: () => import('~/components/Loando.vue'),
    filter: (consents, user, data) => false,
    options: [],
},
  {
    type: "radio",
    question: "Czy masz dzieci?",
    prop: "prop35",
    filter: () => false,
    options: ["tak", "nie"],
    inisTrack: "cpl_profilowe_13_dzieci",
  },
   {
    type: "radio",
    question: "Czy chcesz przetestować nowoczesne aparaty słuchowe za darmo?",
    prop: "prop67",
    filter: (consents, user) => false, /* {
    d
      const today = new Date();
      const maxDate = sub(today, { years: 60 });
      const date = parse(user.dob as string, "dd-MM-yyyy", new Date());
      return ["prop22", "prop26", "prop27"].every((c) => consents.includes(c));
      // You may want to re-enable this logic:
      // && date.toString() !== 'Invalid Date' && (isBefore(date, maxDate) || isEqual(date, maxDate))
    }, */
    options: ["tak, chętnie", "nie jestem zainteresowany/a"],
    inisTrack: "cpl_coreg_7_aparaty",
  },
  {
    type: "radio",
    question: "Co by Cię przekonało do zakupu pakietu medycznego?",
    prop: "prop71",
    filter: () => false,
    /* filter: (consents, user) => {
      const today = new Date();
      const maxDate = sub(today, { years: 60 });
      const date = parse(user.dob as string, "dd-MM-yyyy", new Date());
      return ["prop22", "prop26", "prop27"].every((c) => consents.includes(c));
    }, */
    options: [
      "najniższa rynkowa cena",
      "brak kolejek",
      "pakiet zawierający teleporady oraz wizyty stacjonarne",
      "nic by mnie nie przekonało",
    ],
    inisTrack: "cpl_coreg_7_+pakiet_medyczny+",
  },
  {
    type: "radio",
    question: "Czy chcesz nauczyć się inwestować?",
    prop: "prop69",
    filter: () => false,
    options: ["tak, chcę porozmawiać ze specjalistą", "nie interesuje mnie ten temat"],
    inisTrack: "cpl_coreg_5_inwestycje",
  },
  {
    type: "radio",
    question: 'Czy chcesz pobrać aplikację ułatwiającą codzienne zarabianie na małe przyjemności?',
    prop: 'prop76',
    filter: (consensts) => false, // ['prop22', 'prop26', 'prop27'].every(c => consensts.includes(c)),
    options: ["TAK - chcę spróbować i zarobić", "NIE - rezygnuję z korzyści"],
    onAnswer: async (answer) => {
      if (answer === "TAK - chcę spróbować i zarobić") {
        window.open('https://app.polecamprodukt.pl/?utm_medium=konkurs&utm_source=wygodny-dom&utm_campaign=salelifter', '_blank', 'noopener');
      }
    },
    image: {
      src: '/img/image17.png',
      class: 'w-48 h-auto'
    }
  },
];

export const profileQuestions: RegistrationQuestion[] = [
  {
    type: "radio",
    question: "Czy masz ogród?",
    prop: "prop36",
    filter: () => false,
    options: ["tak", "nie"],
    inisTrack: "cpl_profilowe_2_dom",
  },
  {
    type: "radio",
    question: "Na co dzień poruszasz się:",
    prop: "prop37",
    filter: () => false,
    class: "in-row-images",
    inisTrack: "cpl_profilowe_3_komunikacja",
    options: [
      { label: "samochodem", img: "/img/autem.jpeg" },
      { label: "komunikacją miejską", img: "/img/komunikacja.jpeg" },
      { label: "rowerem", img: "/img/rowerem.jpeg" },
      { label: "pieszo", img: "/img/pieszo.jpeg" },
      { label: "inne", img: "/img/inaczej.jpeg", class: "md:col-span-2" },
      { label: "siedzę w domu", img: "/img/wdomu.jpeg", class: "md:col-span-2" },
    ],
  },
  {
    type: "radio",
    question: "Jakie masz wykształcenie?",
    inisTrack: "cpl_profilowe_4_wyksztalcenie",
    prop: "prop38",
    filter: (consents) => false, //["prop26", "prop27"].every((c) => !consents.includes(c)),
    options: ["podstawowe", "gimnazjalne", "zasadnicze", "średnie", "wyższe"],
  },
];

export const partners = [
    {
        id: 1,
        name: "Energia",
        label: "Energia (dostawcy energii, paliw, gazu itp.)",
        enabled: true
    },
    {
        id: 2,
        name: "Finanse",
        label: "Finanse (pożyczki, karty kredytowe, kredyty, inwestycje, odszkodowania itp.)",
        enabled: true
    },
    {
        id: 3,
        name: "Handel detaliczny",
        label: "Handel detaliczny (sprzedaż online, stacjonarna, FMCG, motoryzacja, beauty itp.)",
        enabled: true
    },
    {
        id: 4,
        name: "Lifestyle",
        label: "Lifestyle (zdrowie i uroda, fitness itp.)",
        enabled: true
    },
    {
        id: 5,
        name: "Media i wydawnictwa",
        label: "Media i wydawnictwa (hobby, gry, edukacja, social media itp.)",
        enabled: true
    },
    {
        id: 6,
        name: "Telekomunikacja",
        label: "Telekomunikacja (usługi telefoniczne i internetowe itp.)",
        enabled: true
    },
    {
        id: 7,
        name: "Turystyka",
        label: "Turystyka (podróże, noclegi, biura podróży itp.)",
        enabled: true
    },
    {
        id: 8,
        name: "Ubezpieczenia",
        label: "Ubezpieczenia (osobowe, turystyczne, majątkowe itp.)",
        enabled: true
    },
    {
        id: 9,
        name: "INIS Sp. z o.o.",
        label: "INIS Sp. z o.o., z siedzibą w Rybniku (44‑200), ul. Raciborska 35a",
        enabled: true
    },
    {
        id: 10,
        name: "Caf Call Sp. z o.o.",
        label: "Caf Call Sp. z o.o. ul. rondo Marsz. Józefa Piłsudskiego 28, 05-120 Legionowo",
        enabled: true
    },
    {
        id: 11,
        name: "Fundacja Lekarze bez Granic",
        label: "Fundacja 'Lekarze bez Granic' ul. Sapieżyńska 10A, 00-215 Warszawa",
        enabled: true
    },
    {
        id: 12,
        name: "Colonnade Insurance Societe Anonyme",
        label: "Colonnade Insurance Societe Anonyme SA Oddział w Polsce, ul. Prosta 67, 00-838 Warszawa",
        enabled: true
    },
    {
        id: 13,
        name: "Call Center House Sp. z o.o.",
        label: "Call Center House Sp. z o.o. Aleja T. Kościuszki 80/82, 90-437 Łódź",
        enabled: true
    },
    {
        id: 14,
        name: "Sanmarks Sp. z o.o.",
        label: "Sanmarks Sp. z o.o. ul. Słowackiego 36, Lubaczów",
        enabled: true
    },
  {
        id: 15,
        name: "CC POINT Sp. z o.o.",
        label: "CC POINT Sp. z o.o. ul. Aleja T. Kościuszki nr 80/82, 90-437 Łódź",
        enabled: true
    },
	{
        id: 16,
        name: "Prooperate sp. z o.o.",
        label: "Prooperate sp. z o.o., ul. Poloneza 93, 02-826 Warszawa",
        enabled: true
    },
 {
        id: 17,
        name: "Alpha Sp. z o.o.",
        label: "Alpha Sp. z o.o.,ul. Juliusza Słowackiego 24/67, 35-060 Rzeszów",
        enabled: true
    },
 {
        id: 18,
        name: "Franki Kancelaria Sp. z o.o.",
        label: "Franki Kancelaria Sp. z o.o., ul. Izaaka 7, 31-057 Kraków",
        enabled: true
    },
 {
        id: 19,
        name: "Sławomir Glinkau",
        label: "Sławomir Glinkau, ul, Ptasia 5/19, 93-571 - w celu prezentacji oferty Phinance S.A.",
        enabled: true
    },
];
