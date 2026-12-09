export type Category = "Inxhinieri" | "Robotikë" | "Coding";
export type Program = {
  id: string; name: string; category: Category; ages: string; duration?: string;
  description: string; skills: string[]; image: string; color: "blue" | "red" | "green" | "yellow";
};
export const programs: Program[] = [
  { id: "big-builders", name: "Big Builders", category: "Inxhinieri", ages: "4–6 vjeç", duration: "60 min", description: "Zbulim i koncepteve shkencore përmes ndërtimeve kreative dhe lojës.", skills: ["Ndërtim", "Aftësi motorike", "Bashkëpunim"], image: "/images/BBmodel.png", color: "yellow" },
  { id: "brick-challenge", name: "Brick Challenge", category: "Inxhinieri", ages: "9–13 vjeç", duration: "75 min", description: "Eksplorim i mekanikës klasike përmes modeleve dhe eksperimenteve.", skills: ["Mekanikë", "Kreativitet", "Mendim kritik"], image: "/images/BCmodel.jpg", color: "green" },
  { id: "algoplay", name: "AlgoPlay", category: "Robotikë", ages: "8–11 vjeç", duration: "75 min", description: "Programim fizik dhe robotikë përmes sfidave praktike.", skills: ["Algoritme", "Robotikë", "Zgjidhje problemesh"], image: "/images/APmodel.jpg", color: "red" },
  { id: "galileo-technic", name: "Galileo Technic", category: "Inxhinieri", ages: "7–15 vjeç", duration: "75 min", description: "Ndërtime me mekanizma më kompleksë dhe koncepte të avancuara inxhinierike.", skills: ["Mekanizma", "Inxhinieri", "Eksperimente"], image: "/images/BCmodel.jpg", color: "blue" },
  { id: "coding", name: "Coding", category: "Coding", ages: "7–15 vjeç", description: "Nga lojërat interaktive te aplikacionet web, inteligjenca artificiale dhe elektronika.", skills: ["Scratch", "JavaScript", "Python", "Arduino"], image: "/images/14-17.png", color: "red" },
];
// Proposed learning tracks; confirm official offerings before publication.
export const codingTracks = ["Scratch", "JavaScript & Web Development", "Python & AI", "Arduino & Electronics", "Nuk jam i/e sigurt"];
export const categories = ["Të gjitha", "Inxhinieri", "Robotikë", "Coding"] as const;
