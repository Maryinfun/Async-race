import './startPage.scss';
import UiComponents from '../../components/uiComponents';

class StartPage {
  uiComponents: UiComponents;
  body: HTMLElement;
  constructor() {
    this.uiComponents = new UiComponents();
    this.body = document.body;
  }
  render(body: HTMLElement) {
    if (body.childNodes) {
      body.innerHTML = '';
    }
    const data: string = JSON.parse(localStorage.getItem('jsonData') as string);
    const startPage: HTMLElement = document.createElement('div');
    startPage.classList.add('start-page');
    const wrapper: HTMLElement = document.createElement('div');
    wrapper.classList.add('start-page__wrapper');
    const gameTitle: HTMLElement = document.createElement('h1');
    gameTitle.classList.add('wrapper__game-title');
    gameTitle.innerText = 'RSS Puzzle World';
    const playerName: HTMLElement = document.createElement('h2');
    playerName.classList.add('wrapper__player-name');
    playerName.innerText = `Dear ${Object.values(data)[0]} ${Object.values(data)[1]}`;

    const gameDescription: HTMLElement = document.createElement('h2');
    gameDescription.classList.add('wrapper__game-description');

    const startPageButton: HTMLButtonElement = this.uiComponents.button(
      'START',
      false,
      undefined,
      'start-page-button'
    );

    // TEXT IS PRINTING
    let i = 0;
    const txt: string = `You're here to be involved into an amazing world of English with puzzles. There are 6 level of difficulties, 10 sentences per round. Your task is to build the right sentence from the  mixed words every time and to collect a famous painting. Are you wondering? `;
    const speed = 25; /* Скорость/длительность эффекта в миллисекундах */

    (function typeWriter(): void {
      if (i < txt.length) {
        gameDescription.innerHTML += txt.charAt(i);
        i++;
        setTimeout(typeWriter, speed);
      }
    })();

    wrapper.append(gameTitle, playerName, gameDescription, startPageButton);
    startPage.append(wrapper);
    body.append(startPage);
  }
}

export default StartPage;
