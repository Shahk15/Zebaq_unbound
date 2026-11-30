export type VideoItem = {
  name: string;
  company: string;
  caption: string;
  // Video file: put it in public/videos/ and write "/videos/name.mp4", or use a full https:// link.
  // This one also plays as a muted preview when the card is hovered.
  // If src is set, it takes priority over youtube.
  src?: string;
  // Or a YouTube link (watch, youtu.be or shorts) or just the 11 character video id.
  youtube?: string;
  // Card picture (public/images/videos/name.jpg). Optional, YouTube thumbnail is used if empty.
  poster?: string;
};

// Replace the placeholder names and captions with real client details.
export const VIDEOS: VideoItem[] = [
  {
    name: "Niel Israel",
    company: "Sketchlogy USA",
    caption: "How ZEBAQ helped us…",
    youtube: "https://youtube.com/shorts/YaSTcnnwQso?si=otmb_EsKNbzPSbYd",
  },
  {
    name: "Eric K. King ",
    company: "VetsWhatsNext",
    caption: "What changed after working together…",
    youtube: "https://youtube.com/shorts/c7MZyXnzkag?si=NarUUpbzgw6oXAI-",
  },
  {
    name: "Adam Polochi",
    company: "New Era Watch Company",
    caption: "Why we'd recommend ZEBAQ…",
    youtube: "https://youtube.com/shorts/MDlFwD2KOwU?si=4Qxh96oCxAGSJVoq",
  },
  {
    name: "Karim Babool",
    company: "Bright Owl Tutoring",
    caption: "Why we'd recommend ZEBAQ…",
    youtube: "https://youtube.com/shorts/EVUrfB7D2mc?si=xfAwjn5rqyVBglH2",
  },
];