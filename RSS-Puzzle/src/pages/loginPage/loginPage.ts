import './loginPage.scss';
import UiComponents from '../../components/uiComponents';

class LoginPage {
  uiComponents: UiComponents;
  body: HTMLElement;

  constructor() {
    this.body = document.body;
    this.uiComponents = new UiComponents();
  }

  clickLoginButton = () => {
    const firstName = localStorage.getItem('firstName');
    const lastName = localStorage.getItem('lastName');

    if (firstName && lastName) {
      const data = {
        data1: firstName,
        data2: lastName,
      };
      localStorage.setItem('jsonData', JSON.stringify(data));
    }
  };

  checkInput(num: number, data: string): boolean {
    if (data.length < num) {
      return false;
    }
    if (data[0] != data[0].toUpperCase()) {
      return false;
    }
    const validSymbols = /^[A-Z]{1}[a-z-]{2,}$/; 
    if (!validSymbols.test(data)) {
      return false;
    }
    return true;
  }

  render(body: HTMLElement) {
    if (body.childNodes) {
      body.innerHTML = '';
    }
    if (localStorage.getItem('firstName')) {
      localStorage.setItem('firstName', '');
    }
    if (localStorage.getItem('lastName')) {
      localStorage.setItem('lastName', '');
    }

    const button: HTMLButtonElement = this.uiComponents.button(
      'Log in',
      true,
      this.clickLoginButton,
      'login-button'
    );
    button;
    const minLengthFirstName: number = 3;
    const minLengthLastName: number = 4;

    const loginPage: HTMLElement = document.createElement('div');
    loginPage.classList.add('login-page');

    const wrapper: HTMLElement = document.createElement('div');
    wrapper.classList.add('login-page__wrapper');

    const greeting: HTMLElement = document.createElement('h1');
    greeting.classList.add('wrapper__greeting');
    greeting.innerText = `Welcome!
    Please log in to play`;

    const inputNameWrapper: HTMLElement = document.createElement('div');
    inputNameWrapper.classList.add('wrapper__input');

    const inputName: HTMLInputElement = document.createElement('input');
    inputName.classList.add('wrapper__input-name');
    inputName.classList.add('login-page__input');
    inputName.id = 'firstName';
    inputName.placeholder = 'First Name';

    const tipsName: HTMLElement = document.createElement('div');
    tipsName.classList.add('wrapper__input-tips');
    const tipsNameText: HTMLElement = document.createElement('span');
    tipsNameText.classList.add('input-tips__text');
    tipsNameText.innerText = `Your name should start with the uppercase first letter, include at minimum 3 English alphabet letters and optional hyphen symbol only`;
    tipsName.append(tipsNameText);
    inputNameWrapper.append(inputName, tipsName);

    // document.addEventListener('DOMContentLoaded', function () {
    //   const data: string = JSON.parse(localStorage.getItem('jsonData') as string);
    //   if (data) {
    //     inputName.value = Object.values(data)[0];
    //     inputLastName.value = Object.values(data)[1];
    //     localStorage.setItem(
    //       'firstName',
    //       Object.values(data)[0]
    //     ); /*PROBABLY SHOULD BE REMOVED LATER */
    //     localStorage.setItem(
    //       'lastName',
    //       Object.values(data)[1]
    //     ); /*PROBABLY SHOULD BE REMOVED LATER */

    //     button.disabled = false;
    //   }
    // });

    inputName.addEventListener('input', (event) => {
      const userData: string = (event.target as HTMLInputElement).value;
      if (!this.checkInput(minLengthFirstName, userData)) {
        tipsName.classList.add('tips-show');
      } else {
        tipsName.classList.remove('tips-show');
      }

        if (localStorage.getItem('firstName')) {
          localStorage.setItem('firstName', '');
        }
      if (userData) {
        localStorage.setItem('firstName', userData);
      }
      if (
        localStorage.getItem('lastName') &&
        this.checkInput(minLengthFirstName, userData) &&
        this.checkInput(minLengthLastName, localStorage.getItem('lastName') as string)
      ) {
        tipsNameText.classList.add('tips-show');
        button.disabled = false;
      } else {
        button.disabled = true;
      }
    });

    const inputLastNameWrapper: HTMLElement = document.createElement('div');
    inputLastNameWrapper.classList.add('wrapper__input');

    const inputLastName: HTMLInputElement = document.createElement('input');
    inputLastName.min = '4';
    inputLastName.classList.add('wrapper__input-last-name');
    inputLastName.classList.add('login-page__input');
    inputLastName.placeholder = 'Last Name';

    const tipsLastName: HTMLElement = document.createElement('div');
    tipsLastName.classList.add('wrapper__input-tips');
    const tipsLastNameText = document.createElement('span');
    tipsLastNameText.classList.add('input-tips__text');
    tipsLastNameText.innerText = `Your name should start with the uppercase first letter, include at minimum 4 English alphabet letters and optional hyphen symbol only`;
    tipsLastName.append(tipsLastNameText);
    inputLastNameWrapper.append(inputLastName, tipsLastName);

    inputLastName.addEventListener('input', (event) => {
      const userData: string = (event.target as HTMLInputElement).value;
      if (!this.checkInput(minLengthLastName, userData)) {
        tipsLastName.classList.add('tips-show');
      } else {
        tipsLastName.classList.remove('tips-show');
      }
      if (userData) {
        localStorage.setItem('lastName', userData);
      }
      if (
        localStorage.getItem('firstName') &&
        this.checkInput(minLengthLastName, userData) &&
        this.checkInput(minLengthFirstName, localStorage.getItem('firstName') as string)
      ) {
        button.disabled = false;
      } else {
        button.disabled = true;
      }
    });
    loginPage.append(greeting, inputNameWrapper, inputLastNameWrapper, button);
    body.append(loginPage);

    return loginPage;
  }
}

export default LoginPage;
