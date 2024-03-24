import { UiComponents } from "../components/uiComponents";
import './winnersPage.scss'

class MainWinnersPage {
  uiComponents: UiComponents;
  body: HTMLElement;
  constructor() {
    this.uiComponents = new UiComponents();
    this.body = document.body;
  }

  render(body: HTMLElement) {
    const main: HTMLElement = document.querySelector(".main") as HTMLElement;
    const title: HTMLElement = this.uiComponents.createElement('h1', 'main__title', undefined, undefined, 'WINNERS ()')
    const pagesNumber: HTMLElement = this.uiComponents.createElement('h2', 'main__pages-number', undefined, undefined, 'Page #1')

    const tableDataNames: HTMLElement = this.uiComponents.createElement('div', 'main__table');
    const number: HTMLElement = this.uiComponents.createElement('div', 'table__number', undefined, undefined, 'Number');
    const car: HTMLElement = this.uiComponents.createElement('div', 'table__car', undefined, undefined, 'Car');
    const name: HTMLElement = this.uiComponents.createElement('div', 'table__name', undefined, undefined, 'Name');
    const wins: HTMLElement = this.uiComponents.createElement('div', 'table__wins', undefined, undefined, 'Wins');
    const bestTime: HTMLElement = this.uiComponents.createElement('div', 'table__best-times', undefined, undefined, 'Best time (seconds)');

    tableDataNames.append(number, car, name, wins, bestTime)
    main.append(title, pagesNumber, tableDataNames)
    return [title, pagesNumber];
  }
}

export default MainWinnersPage;
