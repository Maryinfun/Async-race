import { addHeader } from "../components/baseComponents/header/header";
import Footer from "../components/baseComponents/footer/footer";
import { addMain } from "../components/baseComponents/main/main";
import MainGaragePage from "../pages/garagePage";

class App {
  body: HTMLElement;
  mainGaragePage: MainGaragePage;
  footer: Footer;

  constructor() {
    (this.body = document.body),
      addHeader(this.body),
      addMain(this.body),
      (this.mainGaragePage = new MainGaragePage()),
      this.footer = new Footer()
  }
  run() {
    addHeader;
    addMain;
    this.mainGaragePage.render(this.body);
    this.footer.render(this.body);
  }
}
export default App;
