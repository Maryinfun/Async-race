import addHeader from "../components/baseComponents/header";

class App {
    body: HTMLElement;

    constructor() {
        this.body = document.body,
        addHeader(this.body)

    }
    run() {
        addHeader;
    }
}
export default App;