interface LevelData {
  id: string;
  name: string;
  imageSrc: string;
  cutSrc: string;
  author: string;
  year: string;
}
interface Words {
  audioExample: string;
  textExample: string;
  textExampleTranslate: string;
  id: number;
  word: string;
  wordTranslate: string;
}
export interface Level {
  rounds: {
    levelData: LevelData;
    words: Words[];
  }[];
  roundsCount: number;
}
