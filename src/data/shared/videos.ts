export type VideoItem = {
  name: string;
  company: string;
  // YouTube link (watch, youtu.be or shorts) or just the 11 character video id.
  youtube?: string;
  // Optional override for the YouTube thumbnail.
  poster?: string;
};

export const VIDEOS: VideoItem[] = [
  {
    name: "Eric K. King",
    company: "VetsWhatsNext",
    youtube: "c7MZyXnzkag",
  },
  {
    name: "New Era Wipes Company",
    company: "",
    youtube: "MDlFwD2KOwU",
  },
  {
    name: "Rick Morgan",
    company: "Franchise Consultant",
    youtube: "qOsQTT-ep2o",
  },
  {
    name: "Bright Owl Tutoring",
    company: "",
    youtube: "EVUrfB7D2mc",
  },
  {
    name: "Neil Israel",
    company: "Sketchology USA",
    youtube: "YaSTcnnwQso",
  },
  {
    name: "Disha & Isha Home Decor",
    company: "",
    youtube: "t9xw4Ky20zM",
  },
];  