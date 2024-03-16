import LoginPage from '../pages/loginPage/loginPage';
import UserPage from '../pages/userPage/userPage';
import StartPage from '../pages/startPage/startPage';
import GamePage from '../pages/gamePage/gamePage';
// import { clickWordCard } from "../controller/events";

class App {
  body: HTMLElement;

  loginPage: LoginPage;
  userPage: UserPage;
  startPage: StartPage;
  gamePage: GamePage;

  constructor() {
    this.body = document.body;
    this.loginPage = new LoginPage();
    this.userPage = new UserPage();
    this.startPage = new StartPage();
    this.gamePage = new GamePage();
  }

  loadPages() {
    const jsonData = localStorage.getItem('jsonData');

    if (jsonData) {
      this.userPage.render(this.body);
      const logoutButton: HTMLButtonElement = document.querySelector(
        '.logout-button'
      ) as HTMLButtonElement;
      const startButton: HTMLButtonElement = document.querySelector(
        '.start-button'
      ) as HTMLButtonElement;
      logoutButton.addEventListener('click', () => this.loadPages());
      startButton.addEventListener('click', () => {
        this.startPage.render(this.body);
        const startPage: HTMLElement = document.querySelector('.start-page') as HTMLElement;
        startPage.addEventListener('click', (event?) => {
          console.log((event?.target as HTMLButtonElement).tagName);

          // const element: HTMLButtonElement = event.target as HTMLButtonElement;
          if ((event?.target as HTMLButtonElement).tagName === 'BUTTON') {
            this.gamePage.render(this.body);
          }
        });
      });
    } else {
      this.loginPage.render(this.body);
      const logInButton: HTMLButtonElement = document.querySelector(
        '.login-button'
      ) as HTMLButtonElement;
      logInButton.addEventListener('click', () => this.loadPages());
    }
  }

  run(): void {
    this.loadPages();
    // clickWordCard();

  }
}

export default App;
