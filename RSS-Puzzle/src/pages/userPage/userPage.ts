import './userPage.scss';
import UiComponents from '../../components/uiComponents';
class UserPage {
  uiComponents: UiComponents;
  body: HTMLElement;
  constructor() {
    this.uiComponents = new UiComponents();
    this.body = document.body;
  }
  clickLogOutButton() {
    localStorage.removeItem('jsonData');
  }
  render(body: HTMLElement) {
    if (body.childNodes) {
      body.innerHTML = '';
    }
    const data: string = JSON.parse(localStorage.getItem('jsonData') as string);
    const userPage: HTMLElement = document.createElement('div');
    userPage.classList.add('user-page');
    const wrapper: HTMLElement = document.createElement('div');
    wrapper.classList.add('user-page__wrapper');
    const greeting: HTMLElement = document.createElement('h1');
    greeting.classList.add('wrapper__greeting');
    greeting.innerText = `Welcome ${Object.values(data)[0]} ${Object.values(data)[1]}
        Press START to play`;
    const startButton: HTMLButtonElement = this.uiComponents.button(
      `Let's go`,
      false,
      undefined,
      'start-button'
    );
    const logOutButton: HTMLButtonElement = this.uiComponents.button(
      'LogOut',
      false,
      this.clickLogOutButton,
      'logout-button'
    );
    const alternative: HTMLElement = document.createElement('h1');
    alternative.classList.add('wrapper__alternative');
    alternative.innerText = 'or';
    wrapper.append(greeting, startButton, alternative, logOutButton);

    userPage.append(wrapper);
    body.append(userPage);
  }
}
export default UserPage;
