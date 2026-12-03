export type ClientQuote = {
  quote: string;
  name: string;
  company?: string;
  service: string;
  verify?: boolean;
};

export const CLIENT_QUOTES: ClientQuote[] = [
  {
    quote: "They are really professional and very well trained teams — what they committed, they have proven.",
    name: "RSR Tours and Travel",
    company: "RSR Tours and Travel",
    service: "Digital marketing",
    verify: true,
  },
  {
    quote: "Got them to design my website. Very happy with the quality of work.",
    name: "Surajit Haldar",
    service: "Web design",
    verify: true,
  },
  {
    quote: "They are good at online marketing services and they consult really well as per the requirement.",
    name: "Virendra Choudhary",
    service: "Online marketing",
    verify: true,
  },
];
