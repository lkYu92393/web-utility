class PasswordGeneratorPage {
    #host = null;
    #title = null;
    #pageEle = null;
    constructor(cssSelector) {
        const hostEle = document.querySelector(cssSelector);
        this.#host = hostEle;
        this.#title = "Password Generator";
        this.#createPageEle();
    }

    #createPageEle() {
        this.#pageEle = document.createElement('div');
        const containerEle = document.createElement('div');
        containerEle.className = 'section';
        containerEle.innerHTML = `
            <div>${this.#title}</div>
        `;
        const contentEle = document.createElement('div');
        contentEle.innerHTML = `
        <div id="checkbox" style="display:grid;grid-template-columns:1fr 1fr">
            <div>
                <input id="lower-case" type="checkbox" checked /><label for="lower-case">Lower case (a-z)</label>
            </div>
            <div>
                <input id="upper-case" type="checkbox" checked /><label for="upper-case">Upper case (A-Z)</label>
            </div>
            <div>
                <input id="number" type="checkbox" checked /><label for="number">Number (0-9)</label>
            </div>
            <div>
                <input id="special" type="checkbox" /><label for="special">Special character (!@#$%^&*-_=+)</label>
            </div>
            <div>
                Length: <input id="length" type="number" value="8" />
            </div>
        </div>
        `;
        const generateDivEle = document.createElement('div');
        generateDivEle.innerHTML = `
        <div>
            Output is: <label id="output"></label>
        </div>`;
        const btnDivEle = document.createElement('div');
        const btnGenerateEle = document.createElement('button');
        btnGenerateEle.addEventListener('click', () => {
            const ele = document.getElementById('output');
            ele.innerText = this.getCharArray();
        });
        btnGenerateEle.textContent = "Generate";
        btnDivEle.appendChild(btnGenerateEle);
        generateDivEle.prepend(btnDivEle)
        contentEle.appendChild(generateDivEle);
        containerEle.appendChild(contentEle);
        this.#pageEle.appendChild(containerEle);
    }

    getCharArray() {
        const number = "1234567890";
        const lowercase = "abcdefghijklmnopqrstuvwxyz";
        const uppercase = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
        const special = "!@#$%^&*-_=+";
        const bracket = "()[]{}";
    
        let array = [];
        if (document.getElementById('number').checked) array = array.concat(number);
        if (document.getElementById('lower-case').checked) array = array.concat(lowercase);
        if (document.getElementById('upper-case').checked) array = array.concat(uppercase);
        if (document.getElementById('special').checked) array = array.concat(special);
        // if (document.getElementById('bracket').checked) array = array.concat(bracket);
    
        let text = array.join('');
    
        let length = parseInt(document.getElementById('length').value);
        let output = "";
        for (let i = 0; i < length; i++) {
            output += text.charAt(Math.floor(Math.random() * text.length));
        }
        return output;
    }

    attach() {
        document.querySelector('title').textContent = this.#title;
        this.#host.appendChild(this.#pageEle);
        history.pushState({}, null, "#passwordGenerator")
    }

    detach() {
        this.#host.innerHTML = '';
    }
}

classPage.passwordGenerator = PasswordGeneratorPage;