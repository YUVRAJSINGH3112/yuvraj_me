export interface Education {
  id: number;
  institution: string;
  degree: string;
  logo: string;
  duration: string;
  location: string;
  description: string[];
}

export const educations: Education[] = [
  {
    id: 1,
    institution: "BBDNIIT",
    degree: "B.Tech in Computer Science and Engineering",
    logo: "/experience/bbdniit.png",
    duration: "2023 - 2027",
    location: "Lucknow, India",
    description: [
      "Currently pursuing B.Tech in Computer Science and Engineering (CSE) at BBDNIIT, Lucknow.",
      "Expected graduation: 2027",
    ],
  },
  {
    id: 2,
    institution: "Modern Academy",
    degree: "Class XII - ISC",
    logo: "/experience/modern-academy.png",
    duration: "2023",
    location: "Lucknow, India",
    description: [
      "Percentage: 92%",
    ],
  },
  {
    id: 3,
    institution: "Modern Academy",
    degree: "Class X - ICSE",
    logo: "/experience/modern-academy.png",
    duration: "2021",
    location: "Lucknow, India",
    description: [
      "Percentage: 95.2%",
    ],
  },
];
