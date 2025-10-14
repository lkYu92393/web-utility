class MainPage {
    #host = null;
    #title = null;
    #pageEle = null;
    constructor(cssSelector) {
        const hostEle = document.querySelector(cssSelector);
        this.#host = hostEle;
        this.#title = "Utility";
        this.#createPageEle();
    }

    #createPageEle() {
        this.#pageEle = document.createElement('div');
        const utlEle = document.createElement('div');
        utlEle.innerHTML = `
        <div class="section">
            <div>Utility Page</div>
            <div>
                <ul>
                    <li>${createLinkElement("passwordGenerator", "Password Generator")}</li>
                    <li>${createLinkElement("perkStringConvertor", "FO76 Perk String Convertor")}</li>
                </ul>
            </div>
        </div>
        <div class="section">
            <div>Just for fun</div>
            <div>
                <ul>
                    <li>${createLinkElement("gravityBall", "Ball Under Gravity")}</li>
                    <li>${createLinkElement("breakout", "Breakout (not working)")}</li>
                    <li><a href="html/fun/particle_simulation.html">2D Gas Molecule</a></li>
                    <li><a href="html/fun/breakout.html">Breakout</a></li>
                    <li><a href="html/fun/tetris.html">Tetris</a></li>
                </ul>
            </div>
        </div>
        <div class="section">
            <div>Example</div>
            <div>
                <ul>
                    <li>${createLinkElement("datatableExample", "Datatable")}</li>
                    <li>${createLinkElement("formExample", "Form")}</li>
                    <li><a href="html/example/templateTest.html">Template Test</a></li>
                </ul>
            </div>
        </div>
        `;
        this.#pageEle.appendChild(utlEle);
    }

    attach() {
        document.querySelector('title').textContent = this.#title;
        this.#host.appendChild(this.#pageEle);
    }

    detach() {
        this.#host.innerHTML = '';
    }
}

classPage.main = MainPage;