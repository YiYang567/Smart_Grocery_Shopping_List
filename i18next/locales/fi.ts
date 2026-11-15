const fi = {
  common: {
    save: "Tallenna",
    cancel: "Peruuta",
    delete: "Poista",
    edit: "Muokkaa",
    add: "Lisää",
    close: "Sulje",
  },

  navigation: {
    home: "Etusivu",
    lists: "Ostoslistat",
    favourites: "Suosikit",
    profile: "Profiili",
    settings: "Asetukset",
  },

  home: {
    title: "Älykäs ostoslista",
    welcome: "Tervetuloa käyttämään älykästä ostoslistaa!",
    description: "Luo ja hallinnoi ostoslistojasi helposti.",
  },

  listsScreen: {
    title: "Ostoslistani",
    subtitle: "Luo ja hallinnoi ostoslistojasi.",
    weeklyGroceries: "Viikon ruokaostokset",
    weekendShopping: "Viikonlopun ostokset",
  },
  favourites: {
    title: "Suosikkituotteet",
    subtitle: "Tallenna tuotteita käytettäväksi ostoslistoilla.",
    add: "Lisää suosikki",
    empty: "Ei vielä suosikkituotteita. Lisää ensimmäinen suosikki.",
    loading: "Ladataan suosikkeja...",
    removeTitle: "Poista suosikki",
    removeMessage: "Poistetaanko tämä tuote suosikeista?",
    errorTitle: "Suosikkivirhe",
    error: "Suosikkitoimintoa ei voitu suorittaa.",
  },

  favouriteForm: {
    createTitle: "Luo suosikki",
    editTitle: "Muokkaa suosikkia",
    subtitle: "Tallenna tuotteen tiedot myöhempää käyttöä varten.",
    name: "Tuotteen nimi",
    namePlaceholder: "esim. Kauramaito",
    category: "Kategoria",
    categoryPlaceholder: "esim. Maitotuotteiden vaihtoehdot",
    quantity: "Määrä",
    price: "Yksikköhinta",
    pricePlaceholder: "esim. 2,50",
    nameRequired: "Anna tuotteen nimi.",
    categoryRequired: "Anna kategoria.",
    invalidQuantity: "Anna nollaa suurempi määrä (enintään 3 desimaalia).",
    invalidPrice: "Anna kelvollinen hinta (enintään 2 desimaalia).",
    create: "Luo suosikki",
    update: "Tallenna muutokset",
    notFound: "Suosikkia ei löytynyt.",
    saveFailed: "Suosikkia ei voitu tallentaa.",
  },
  profile: {
    title: "Profiili",
    subtitle: "Tämä on mun profiili.",
  },

  settings: {
    title: "Asetukset",
    language: "Kieli",
    changeLanguage: "Vaihda kieltä",
    english: "Englanti",
    finnish: "Suomi",
  },

  shopping: {
    createList: "Luo ostoslista",
    addItem: "Lisää tuote",
    remaining: "Jäljellä",
    purchased: "Ostettu",
    total: "Yhteensä",
    item_one: "{{count}} tuote",
    item_other: "{{count}} tuotetta",
  },
};

export default fi;