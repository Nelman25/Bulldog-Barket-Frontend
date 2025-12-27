import { ADVENTURER_SEEDS } from "@/src/constants/adventurerSeed";

export const getRandomAdventurerAvatar = (): string => {
  const index = Math.floor(Math.random() * ADVENTURER_SEEDS.length);
  const selectedSeed = ADVENTURER_SEEDS[index];

  return `https://api.dicebear.com/9.x/adventurer-neutral/svg?seed=${selectedSeed}`;
};
