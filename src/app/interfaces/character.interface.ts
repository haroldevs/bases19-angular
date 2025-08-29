export interface Character {
  id: number;
  name: string;
  power: number;
}

export interface CharacterAdd {
    name: string;
    power: number;
    addCharacter: () => void;
}