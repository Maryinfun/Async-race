// import { baseValue } from 'src/assets/basevalue';
export function clickWordCard() {
  const wordCards: NodeListOf<HTMLDivElement> = document.querySelectorAll('.main__word-card');
  const imageInnerLines: NodeListOf<HTMLDivElement> = document.querySelectorAll(
    '.image-wrapper__inner-line'
  );
  const cardsWrapper: HTMLElement = document.querySelector(
    '.main__sentence-wrapper'
  ) as HTMLElement;
  const checkButton: HTMLButtonElement = document.querySelector(
    '.check-button'
  ) as HTMLButtonElement;
  imageInnerLines.forEach((line) => {
    if (line.childNodes.length != 0) {
      line.innerHTML = '';
    }
  });
  wordCards.forEach((wordCard) => {
    wordCard.addEventListener('click', (event) => {
      const workingImageLine = imageInnerLines[0];
      if ((event.target as HTMLElement).closest('.main__sentence-wrapper')) {
        (event.target as HTMLElement).remove();
        workingImageLine.append(event.target as HTMLElement);
        if (cardsWrapper.childNodes.length === 0) {
          wordCards.forEach((element) => element.classList.add('word-card_moved'));
          checkButton.disabled = false;
        }
      } else if ((event.target as HTMLElement).closest('.main__image-wrapper')) {
        checkButton.disabled = true;
        wordCards.forEach((element) => element.classList.remove('word-card_moved'));

        (event.target as HTMLElement).classList.remove('word-card_moved');
        (event.target as HTMLElement).remove();
        (cardsWrapper as HTMLElement).appendChild(wordCard);
      }
    });
  });
}

// export function clickCheckButton() {

// }
