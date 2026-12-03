export type GoogleReview = {
  name: string;
  rating: 4 | 5;
  context?: string;
  summary: string;
  excerpt: string;
};

export const TESTIMONIALS: GoogleReview[] = [
  {
    name: "Afrin Khurshid",
    rating: 5,
    context: "Wellness Coach",
    summary: "Recommends ZEBAQ’s social media approach for wellness businesses to showcase services, build credibility and reach potential clients.",
    excerpt: "I appreciate their professional approach",
  },
  {
    name: "Daniel Wright",
    rating: 5,
    context: "US Salon Owner",
    summary: "Credits ZEBAQ’s website development, SEO and social media work with improving online visibility and generating more bookings.",
    excerpt: "I'm getting more bookings",
  },
  {
    name: "Nafeel Insomnia",
    rating: 5,
    summary: "Praises ZEBAQ’s remote delivery across website development, SEO, social media and reputation management.",
    excerpt: "Professional team, real results.",
  },
  {
    name: "Swastik Nanda",
    rating: 4,
    summary: "Recommends ZEBAQ for digital marketing and web services, describing the team as professional and helpful.",
    excerpt: "delivers quality work",
  },
  {
    name: "George Allen",
    rating: 5,
    summary: "Recommends Priyanka and ZEBAQ for web and graphic design, praising their copywriting and marketing insight in strengthening brand identity.",
    excerpt: "Excellent resource for web & graphic design.",
  },
];
