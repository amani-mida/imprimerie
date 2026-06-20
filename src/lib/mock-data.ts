export type OrderStatus =
  | "brouillon"
  | "en_attente"
  | "en_production"
  | "pret"
  | "livre"
  | "annule";

export interface Client {
  id: string;
  name: string;
  phone: string;
}

export interface OrderLine {
  product: string;
  quantity: number;
  unitPrice: number;
}

export interface Payment {
  id: string;
  date: string;
  type: "acompte" | "solde";
  amount: number;
  mode: string;
  reference?: string;
}

export interface Order {
  id: string;
  date: string;
  deadline?: string;
  client: Client;
  status: OrderStatus;
  lines: OrderLine[];
  total: number;
  paid: number;
  note?: string;
  assignedTo?: string;
  progress?: number;
  files?: { name: string; type: string }[];
  payments?: Payment[];
}

export const clients: Client[] = [
  { id: "1", name: "Société Alpha", phone: "+225 07 12 34 56 78" },
  { id: "2", name: "Boutique Mode Plus", phone: "+225 05 23 45 67 89" },
  { id: "3", name: "Restaurant Le Palmier", phone: "+225 07 34 56 78 90" },
  { id: "4", name: "École Les Étoiles", phone: "+225 01 45 67 89 01" },
  { id: "5", name: "Clinique Santé+", phone: "+225 07 56 78 90 12" },
];

export const products = [
  "Flyers A5",
  "Cartes de visite",
  "Affiches A3",
  "Brochures A4",
  "Banderoles",
  "Menus restaurant",
  "Enveloppes",
  "Tampons",
];

export const orders: Order[] = [
  {
    id: "CMD-2024-0056",
    date: "2024-06-01",
    deadline: "2024-06-05",
    client: clients[0],
    status: "en_production",
    assignedTo: "Kouassi N'Guessan",
    progress: 65,
    lines: [
      { product: "Flyers A5", quantity: 5000, unitPrice: 25 },
      { product: "Cartes de visite", quantity: 500, unitPrice: 150 },
    ],
    total: 200000,
    paid: 100000,
    note: "Papier couché 300g, recto-verso couleur",
    files: [
      { name: "flyers-design.pdf", type: "pdf" },
      { name: "logo.png", type: "png" },
    ],
    payments: [
      {
        id: "p1",
        date: "2024-06-01",
        type: "acompte",
        amount: 100000,
        mode: "Espèces",
        reference: "REC-001",
      },
    ],
  },
  {
    id: "CMD-2024-0055",
    date: "2024-05-30",
    deadline: "2024-06-04",
    client: clients[1],
    status: "pret",
    assignedTo: "Aya Koné",
    progress: 100,
    lines: [{ product: "Affiches A3", quantity: 100, unitPrice: 2500 }],
    total: 250000,
    paid: 100000,
    payments: [
      {
        id: "p2",
        date: "2024-05-30",
        type: "acompte",
        amount: 100000,
        mode: "Orange Money",
        reference: "REC-042",
      },
    ],
  },
  {
    id: "CMD-2024-0057",
    date: "2024-06-02",
    deadline: "2024-06-04",
    client: clients[3],
    status: "pret",
    assignedTo: "Aya Koné",
    progress: 100,
    lines: [
      { product: "Cartes de visite", quantity: 300, unitPrice: 150 },
      { product: "Flyers A5", quantity: 2000, unitPrice: 25 },
    ],
    total: 95000,
    paid: 40000,
    payments: [
      {
        id: "p3",
        date: "2024-06-02",
        type: "acompte",
        amount: 40000,
        mode: "Espèces",
        reference: "REC-048",
      },
    ],
  },
  {
    id: "CMD-2024-0054",
    date: "2024-05-29",
    client: clients[2],
    status: "en_attente",
    lines: [{ product: "Menus restaurant", quantity: 200, unitPrice: 500 }],
    total: 100000,
    paid: 30000,
  },
  {
    id: "CMD-2024-0053",
    date: "2024-05-28",
    client: clients[3],
    status: "livre",
    lines: [{ product: "Brochures A4", quantity: 300, unitPrice: 800 }],
    total: 240000,
    paid: 240000,
  },
  {
    id: "CMD-2024-0052",
    date: "2024-05-27",
    client: clients[4],
    status: "annule",
    lines: [{ product: "Banderoles", quantity: 2, unitPrice: 45000 }],
    total: 90000,
    paid: 0,
  },
  {
    id: "CMD-2024-0051",
    date: "2024-05-26",
    client: clients[0],
    status: "en_production",
    assignedTo: "N'Guessan Kouamé",
    progress: 40,
    lines: [{ product: "Enveloppes", quantity: 1000, unitPrice: 75 }],
    total: 75000,
    paid: 25000,
  },
  {
    id: "CMD-2024-0058",
    date: "2024-06-03",
    deadline: "2024-06-05",
    client: clients[4],
    status: "pret",
    assignedTo: "Yao Diabaté",
    progress: 100,
    lines: [{ product: "Brochures A4", quantity: 150, unitPrice: 800 }],
    total: 120000,
    paid: 120000,
    note: "Livraison terrain — client a soldé par Orange Money",
  },
  {
    id: "CMD-2024-0059",
    date: "2024-06-03",
    deadline: "2024-06-05",
    client: clients[3],
    status: "pret",
    assignedTo: "Yao Diabaté",
    progress: 100,
    lines: [{ product: "Flyers A5", quantity: 2000, unitPrice: 25 }],
    total: 50000,
    paid: 50000,
    note: "Livraison école — déjà soldé",
  },
  {
    id: "CMD-2024-0060",
    date: "2024-06-04",
    deadline: "2024-06-06",
    client: clients[2],
    status: "pret",
    assignedTo: "Aya Koné",
    progress: 100,
    lines: [{ product: "Menus restaurant", quantity: 150, unitPrice: 500 }],
    total: 75000,
    paid: 75000,
    note: "Livraison terrain — restaurant, déjà soldé",
  },
];

export const cashMovements = [
  {
    time: "08:30",
    type: "entree" as const,
    description: "Ouverture caisse",
    amount: 50000,
  },
  {
    time: "09:15",
    type: "entree" as const,
    description: "Acompte CMD-2024-0056",
    amount: 100000,
  },
  {
    time: "11:00",
    type: "sortie" as const,
    description: "Achat papier A4",
    amount: 35000,
  },
  {
    time: "14:30",
    type: "entree" as const,
    description: "Solde CMD-2024-0055",
    amount: 150000,
  },
  {
    time: "16:45",
    type: "sortie" as const,
    description: "Fournitures bureau",
    amount: 12000,
  },
];

export const topProducts = [
  { name: "Flyers A5", revenue: 1250000, quantity: 45000 },
  { name: "Cartes de visite", revenue: 980000, quantity: 6200 },
  { name: "Affiches A3", revenue: 750000, quantity: 280 },
  { name: "Brochures A4", revenue: 520000, quantity: 1200 },
  { name: "Menus restaurant", revenue: 380000, quantity: 890 },
];

export const statusLabels: Record<OrderStatus, string> = {
  brouillon: "Brouillon",
  en_attente: "En attente",
  en_production: "En production",
  pret: "Prêt",
  livre: "Livré",
  annule: "Annulé",
};

export type QuoteStatus =
  | "brouillon"
  | "envoye"
  | "accepte"
  | "refuse"
  | "expire"
  | "converti";

export interface Quote {
  id: string;
  date: string;
  validUntil: string;
  client: Client;
  status: QuoteStatus;
  lines: OrderLine[];
  total: number;
  note?: string;
  convertedOrderId?: string;
}

export const quoteStatusLabels: Record<QuoteStatus, string> = {
  brouillon: "Brouillon",
  envoye: "Envoyé",
  accepte: "Accepté",
  refuse: "Refusé",
  expire: "Expiré",
  converti: "Converti en commande",
};

export const quotes: Quote[] = [
  {
    id: "DEV-2024-012",
    date: "2024-06-01",
    validUntil: "2024-06-15",
    client: clients[4],
    status: "envoye",
    lines: [
      { product: "Banderoles", quantity: 3, unitPrice: 45000 },
      { product: "Flyers A5", quantity: 2000, unitPrice: 25 },
    ],
    total: 185000,
    note: "Livraison sous 10 jours ouvrés",
  },
  {
    id: "DEV-2024-011",
    date: "2024-05-28",
    validUntil: "2024-06-10",
    client: clients[1],
    status: "accepte",
    lines: [{ product: "Menus restaurant", quantity: 500, unitPrice: 500 }],
    total: 250000,
  },
  {
    id: "DEV-2024-010",
    date: "2024-05-25",
    validUntil: "2024-06-05",
    client: clients[2],
    status: "converti",
    lines: [{ product: "Menus restaurant", quantity: 200, unitPrice: 500 }],
    total: 100000,
    convertedOrderId: "CMD-2024-0054",
  },
  {
    id: "DEV-2024-009",
    date: "2024-05-20",
    validUntil: "2024-05-30",
    client: clients[0],
    status: "refuse",
    lines: [{ product: "Brochures A4", quantity: 1000, unitPrice: 800 }],
    total: 800000,
    note: "Client a trouvé un tarif concurrent",
  },
  {
    id: "DEV-2024-008",
    date: "2024-06-03",
    validUntil: "2024-06-20",
    client: clients[3],
    status: "brouillon",
    lines: [
      { product: "Cartes de visite", quantity: 500, unitPrice: 150 },
      { product: "Enveloppes", quantity: 500, unitPrice: 75 },
    ],
    total: 112500,
  },
];
