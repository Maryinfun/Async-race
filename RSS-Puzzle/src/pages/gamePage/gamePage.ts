import './gamePage.scss';
import UiComponents from '../../components/uiComponents';
import { tasksLevel1 } from '../../assets/rss-puzzle-data-main/data/wordCollectionLevel1';
import { baseValue } from '../../assets/basevalue';
import { clickWordCard } from '../../controller/events';

class GamePage {
  body: HTMLElement;
  uiComponents: UiComponents;

  constructor() {
    this.body = document.body;
    this.uiComponents = new UiComponents();
  }
  showAnswer = () => {
    console.log('The answer is...');
  };
  checkResult() {
    console.log('hi');
  }
  createLineForSentenceOnImage(): HTMLElement {
    const innerLine: HTMLElement = document.createElement('div');
    innerLine.classList.add('image-wrapper__inner-line');
    return innerLine;
  }
  actionGame(): HTMLElement {
    const checkButton: HTMLButtonElement = document.querySelector(
      '.check-button'
    ) as HTMLButtonElement;
    const existingSentenceWrapper = document.querySelector('.main__sentence-wrapper');
    const main: HTMLElement = document.createElement('div');
    main.classList.add('wrapper__main');

    const imageWrapper: HTMLElement = document.createElement('div');
    imageWrapper.classList.add('main__image-wrapper');
    const stripesNumber: number = 10;
    const innerLine: HTMLElement = document.querySelector(
      '.image-wrapper__inner-line'
    ) as HTMLElement;

    if (existingSentenceWrapper) {
      existingSentenceWrapper.innerHTML = '';
    }
    if (checkButton && !checkButton.disabled) {
      checkButton.disabled = true;
    }
    if (imageWrapper && !innerLine) {
      for (let i: number = 0; i < stripesNumber; i++) {
        imageWrapper.appendChild(this.createLineForSentenceOnImage());
      }
    }

    const sentenceWrapper: HTMLElement = document.createElement('div');
    sentenceWrapper.classList.add('main__sentence-wrapper');

    const levelDataTotal: number = tasksLevel1.rounds.length; /*количество раундов в левеле */
    const levelDataId: string =
      tasksLevel1.rounds[Math.floor(Math.random() * levelDataTotal)].levelData
        .id; /*Рандомно выбираю level */
    const index = tasksLevel1.rounds.findIndex((obj) => obj.levelData.id === levelDataId);

    const chosenLevelObject =
      tasksLevel1.rounds[+index]; /*рандомный левел, по его словам будем проходиться */

    /*ПОЛУЧАЮ МАССИВ ВСЕХ ПРЕДЛОЖЕНИЙ ИЗ РАНДОНОГО ЛЕВЕЛА */
    const textExamplesOfLevelData: string[] = [];
    chosenLevelObject.words.forEach((text) => {
      textExamplesOfLevelData.push(text.textExample);
    });
    baseValue.textExamplesOfLevelData = textExamplesOfLevelData;
    console.log(textExamplesOfLevelData);
    /* МАССИВ ВСЕХ ПРЕДЛОЖЕНИЙ ИЗ РАНДОНОГО ЛЕВЕЛА */

    // imageWrapper.innerHTML = '<img src="../../assets/rss-puzzle-data-main/images/level1/9th_wave.jpg" style="width:100%; height:100%;">';
    // const img = document.createElement('img');
    // img.src = './assets/rss-puzzle-data-main/images/level1/9th_wave.jpg';
    // document.body.appendChild(img);

    let currentTextIndex = baseValue.currentTextIndex;
    if (baseValue.currentTextIndex < textExamplesOfLevelData.length) {
      const text = textExamplesOfLevelData[currentTextIndex];
      const textToWords = text.split(' ').sort(() => Math.random() - 0.5);
      textToWords.forEach((word) => {
        const wordCard = document.createElement('div');
        wordCard.className = 'main__word-card';
        wordCard.textContent = word;
        existingSentenceWrapper
          ? existingSentenceWrapper.appendChild(wordCard)
          : sentenceWrapper.appendChild(wordCard);

        currentTextIndex++;
      });
      clickWordCard();
    }

    main.append(imageWrapper, sentenceWrapper);

    return main;
  }

  render(body: HTMLElement): HTMLElement {
    if (body.childNodes) {
      body.innerHTML = '';
    }
    const gamePage: HTMLElement = document.createElement('div');
    gamePage.classList.add('game-page');
    const wrapper: HTMLElement = document.createElement('div');
    wrapper.classList.add('game-page__wrapper');

    const header: HTMLElement = document.createElement('div');
    header.classList.add('wrapper__header');

    const footer: HTMLElement = document.createElement('div');
    footer.classList.add('wrapper__footer');

    const helpButton: HTMLButtonElement = this.uiComponents.button(
      `I don't know`,
      false,
      this.showAnswer,
      'help-button'
    );

    const checkButton: HTMLButtonElement = this.uiComponents.button(
      'Check',
      true,
      this.checkResult,
      'check-button'
    );

    const newGameButton: HTMLButtonElement = this.uiComponents.button(
      'New Game',
      false,
      this.actionGame,
      'new-game-button'
    );
    footer.append(helpButton, checkButton, newGameButton);
    wrapper.append(header, this.actionGame(), footer);
    gamePage.append(wrapper);
    body.append(gamePage);
    clickWordCard();
    return gamePage;
  }
}
export default GamePage;
