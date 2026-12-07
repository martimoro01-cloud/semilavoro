export type Annuncio = {
  id: string;
  servizio: string;
  emailServizio?: string;
  titolo: string;
  area: string;
  sede: string;
  provincia?: string;
  paese?: string;
  estero?: boolean;
  orario: string;
  chiuso?: boolean;
  tipo_opportunita?: "operatore" | "volontario";
  in_primo_piano?: boolean;
  informazioni?: string;
  regione?: string;
  ralMin?: number;
  ralMax?: number;
  contratto?: string;
  durataContratto?: string | null;
  contrattoDal?: string | null;
  contrattoAl?: string | null;
};

export type AreaDiIntervento = {
  slug: string;
  nome: string;
  descrizione: string;
};

export const areeDiIntervento: AreaDiIntervento[] = [
  {
    slug: "prima-infanzia",
    nome: "Prima infanzia",
    descrizione: "\n",
  },
  {
    slug: "minori",
    nome: "Minori",
    descrizione: "\n",
  },
  {
    slug: "mamma-bambino",
    nome: "Mamma-bambino",
    descrizione: "\n",
  },
  {
    slug: "dipendenze",
    nome: "Dipendenze",
    descrizione: "\n",
  },
  {
    slug: "donne-sotto-tutela",
    nome: "Donne sotto tutela",
    descrizione: "\n",
  },
  {
    slug: "migranti",
    nome: "Migranti",
    descrizione: "\n",
  },
  {
    slug: "disabilita",
    nome: "Disabilità",
    descrizione: "\n",
  },
  {
    slug: "anziani",
    nome: "Anziani",
    descrizione: "\n\n\n",
  },
];

export function trovaArea(slug: string): AreaDiIntervento | undefined {
  return areeDiIntervento.find((area) => area.slug === slug);
}


export const paesiEsteri: string[] = ["Afghanistan","Albania","Algeria","Andorra","Angola","Antigua e Barbuda","Arabia Saudita","Argentina","Armenia","Australia","Austria","Azerbaigian","Bahamas","Bahrein","Bangladesh","Barbados","Belgio","Belize","Benin","Bhutan","Bielorussia","Bolivia","Bosnia ed Erzegovina","Botswana","Brasile","Brunei","Bulgaria","Burkina Faso","Burundi","Cambogia","Camerun","Canada","Capo Verde","Cechia","Ciad","Cile","Cina","Cipro","Città del Vaticano","Colombia","Comore","Congo - Kinshasa","Congo-Brazzaville","Corea del Nord","Corea del Sud","Costa d’Avorio","Costa Rica","Croazia","Cuba","Danimarca","Dominica","Ecuador","Egitto","El Salvador","Emirati Arabi Uniti","Eritrea","Estonia","Eswatini","Etiopia","Figi","Filippine","Finlandia","Francia","Gabon","Gambia","Georgia","Germania","Ghana","Giamaica","Giappone","Gibuti","Giordania","Grecia","Grenada","Guatemala","Guinea","Guinea Equatoriale","Guinea-Bissau","Guyana","Haiti","Honduras","India","Indonesia","Iran","Iraq","Irlanda","Islanda","Isole Marshall","Isole Salomone","Israele","Kazakistan","Kenya","Kirghizistan","Kiribati","Kosovo","Kuwait","Laos","Lesotho","Lettonia","Libano","Liberia","Libia","Liechtenstein","Lituania","Lussemburgo","Macedonia del Nord","Madagascar","Malawi","Malaysia","Maldive","Mali","Malta","Marocco","Mauritania","Mauritius","Messico","Micronesia","Moldavia","Monaco","Mongolia","Montenegro","Mozambico","Myanmar (Birmania)","Namibia","Nauru","Nepal","Nicaragua","Niger","Nigeria","Norvegia","Nuova Zelanda","Oman","Paesi Bassi","Pakistan","Palau","Palestina","Panama","Papua Nuova Guinea","Paraguay","Perù","Polonia","Portogallo","Qatar","Regno Unito","Repubblica Centrafricana","Repubblica Dominicana","Romania","Ruanda","Russia","Saint Kitts e Nevis","Saint Lucia","Saint Vincent e Grenadine","Samoa","San Marino","São Tomé e Príncipe","Senegal","Serbia","Seychelles","Sierra Leone","Singapore","Siria","Slovacchia","Slovenia","Somalia","Spagna","Sri Lanka","Stati Uniti","Sud Sudan","Sudafrica","Sudan","Suriname","Svezia","Svizzera","Tagikistan","Taiwan","Tanzania","Thailandia","Timor Est","Togo","Tonga","Trinidad e Tobago","Tunisia","Turchia","Turkmenistan","Tuvalu","Ucraina","Uganda","Ungheria","Uruguay","Uzbekistan","Vanuatu","Venezuela","Vietnam","Yemen","Zambia","Zimbabwe"];
