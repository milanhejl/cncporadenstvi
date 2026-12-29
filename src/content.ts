export const business = {
  brand: 'CNC poradenství',
  name: 'Milan Hejl',
  street: 'Ústup 11',
  postcode: '679 74',
  city: 'Ústup',
  ico: '64474534',
  phone: '+420 724 093 456',
  email: 'milan@cncporadenstvi.cz',
};

export const services = [
  {
    slug: 'optimalizace-vyroby',
    name: 'Optimalizace výroby',
    title: 'Optimalizace CNC výroby a seřizování strojů',
    description: 'Projdeme váš výrobní postup a najdeme způsob, jak omezit prostoje a zkrátit časy obrábění.',
    intro: 'Kde při obrábění ztrácíte čas? Projdu s vámi celý postup od seřízení stroje po hotový díl a navrhnu konkrétní změny.',
    photo: 'mill',
    topics: [
      ['Seřízení stroje', 'Podíváme se na přípravu stroje pro konkrétní díl. Projdeme upnutí obrobku, volbu nástrojů a pořadí operací.'],
      ['Délka cyklu', 'Společně projdeme program a vyhledáme zbytečné přejezdy, čekání nebo opakované úkony. U vícekanálových strojů se zaměřím i na návaznost operací.'],
      ['Složité díly a starší stroje', 'Pokud si s novým dílem nevíte rady nebo potřebujete znovu rozjet starší stroj, navrhnu postup s ohledem na možnosti vašeho vybavení.'],
    ],
    request: 'Napište mi typ stroje, jaký díl obrábíte a kde ve výrobě vznikají prostoje. Pokud znáte čas jednoho cyklu, připište ho.',
  },
  {
    slug: 'programovani-cnc',
    name: 'Programování CNC',
    title: 'Programování CNC v ISO kódu',
    description: 'Připravím a odladím CNC program v ISO kódu přímo u stroje i na dálku.',
    intro: 'Vytvořím program pro nový díl nebo upravím ten stávající. Pracuji v ISO kódu i se složitými vícekanálovými operacemi.',
    photo: 'turn',
    topics: [
      ['Nový program podle výkresu', 'Podle výkresu součásti a možností stroje navrhnu sled operací. Připravím ISO program pro váš řídicí systém.'],
      ['Ladění a úpravy', 'Když program končí chybou nebo obrábění trvá příliš dlouho, projdu s vámi problematické místo a navrhnu úpravy kódu.'],
      ['Vícekanálové operace', 'U strojů, kde pracuje několik kanálů současně, se zaměřím na rozdělení práce mezi kanály a jejich vzájemnou synchronizaci.'],
    ],
    request: 'Uveďte typ stroje a řídicího systému. Napište, zda potřebujete nový program, nebo úpravu stávajícího. Domluvíme se, co lze vyřešit na dálku.',
  },
  {
    slug: 'skoleni-obsluhy-cnc',
    name: 'Školení obsluhy CNC',
    title: 'Praktické školení obsluhy CNC strojů',
    description: 'Zaškolím vaše pracovníky v obsluze stroje, seřizování a čtení CNC programů.',
    intro: 'Přímo u vašeho stroje ukážu obsluze, jak se vyznat v programu a co jednotlivé kroky znamenají pro obráběný díl.',
    photo: 'mill',
    topics: [
      ['Základy obsluhy', 'Začneme orientací v ovládacím panelu konkrétního stroje. Na běžné zakázce si ukážeme, které údaje obsluha sleduje při práci.'],
      ['Seřizování stroje', 'Na příkladu z vaší výroby projdeme přípravu pracoviště, nastavení nástrojů a práci s korekcemi.'],
      ['Orientace v ISO kódu', 'Ukážeme si vazbu mezi výkresem, jednotlivými bloky programu a pohybem nástroje. Obsluha se naučí dohledat konkrétní operaci v programu.'],
    ],
    request: 'Napište mi, na jakém stroji vaši lidé pracují, jaké mají zkušenosti a co potřebují zvládnout. Podle toho domluvíme rozsah školení.',
  },
] as const;

export const machines = [
  ['CNC frézky', 'Frézování a obrábění složitých tvarů'],
  ['CNC soustruhy', 'Soustružení rotačních dílů'],
  ['Soustružnicko-frézovací centra', 'Kombinace soustružení a frézování'],
  ['Vícekanálové stroje', 'Souběžné operace a synchronizace kanálů'],
  ['Dlouhotočné CNC automaty', 'Obrábění na strojích švýcarského typu'],
];
export const systems = ['Sinumerik', 'Fanuc', 'Mitsubishi', 'Haas', 'Style', 'Tesla NS660 a NS510'];
