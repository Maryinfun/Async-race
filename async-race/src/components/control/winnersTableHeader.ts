import { UiComponents } from "../uiComponents";
class WinnersTableHeader {
    uiComponents: UiComponents;
    constructor() {
        this.uiComponents = new UiComponents();
    }
    render() {
        const wrapper: HTMLElement = this.uiComponents.createElement('div', 'main__wrapper');
        const title: HTMLElement = this.uiComponents.createElement('h1', 'main__title', undefined, undefined, 'WINNERS ()')
        const pagesNumber: HTMLElement = this.uiComponents.createElement('h2', 'main__pages-number', undefined, undefined, 'Page #1')

        const table: HTMLElement = this.uiComponents.createElement(
            "div",
            "main__table"
          );
      
          const tableColumnNames: HTMLElement = this.uiComponents.createElement(
            "div",
            "table__column-names"
          );
          const number: HTMLElement = this.uiComponents.createElement(
            "div",
            "table__number",
            undefined,
            undefined,
            "Number"
          );
          const car: HTMLElement = this.uiComponents.createElement(
            "div",
            "table__car",
            undefined,
            undefined,
            "Car"
          );
          const name: HTMLElement = this.uiComponents.createElement(
            "div",
            "table__name",
            undefined,
            undefined,
            "Name"
          );
          const wins: HTMLElement = this.uiComponents.createElement(
            "div",
            "table__wins",
            undefined,
            undefined,
            "Wins"
          );
          const bestTime: HTMLElement = this.uiComponents.createElement(
            "div",
            "table__best-times",
            undefined,
            undefined,
            "Best time (seconds)"
          );
          tableColumnNames.append(number, car, name, wins, bestTime);

          table.append(tableColumnNames)
        wrapper.append(title, pagesNumber, table)
        return wrapper;
    }
}
export default WinnersTableHeader;