export type ClientQuote = {
  quote: string;
  summary: string;
  name: string;
  company?: string;
  service: string;
  verify?: boolean;
  rating?: 4 | 5;
};

export const CLIENT_QUOTES: ClientQuote[] = [
  {
    quote: "I appreciate their professional approach",
    summary: "A wellness coach recommends ZEBAQ's social media approach for helping wellness businesses showcase their services, build credibility and reach potential clients.",
    name: "Afrin Khurshid",
    service: "Google Review",
    verify: true,
    rating: 5,
  },
  {
    quote: "I'm getting more bookings",
    summary: "A US salon owner appreciates ZEBAQ's website development, SEO and social media services for improving online visibility and generating more bookings.",
    name: "Daniel Wright",
    service: "Google Review",
    verify: true,
    rating: 5,
  },
  {
    quote: "Professional team, real results.",
    summary: "Praises ZEBAQ's remote delivery across website development, SEO, social media and reputation management.",
    name: "Nafeel Insomnia",
    service: "Google Review",
    verify: true,
    rating: 5,
  },
  {
    quote: "delivers quality work",
    summary: "Recommends ZEBAQ for digital marketing and web services and describes the team as professional and helpful.",
    name: "Swastik Nanda",
    service: "Google Review",
    verify: true,
    rating: 4,
  },
  {
    quote: "Excellent resource for web & graphic design.",
    summary: "Recommends Priyanka and ZEBAQ for web and graphic design, highlighting their copywriting and marketing insights.",
    name: "George Allen",
    service: "Google Review",
    verify: true,
    rating: 5,
  },
];
