class PerkStringConvertor {
    #host = null;
    #title = null;
    #pageEle = null;
    constructor(cssSelector) {
        const hostEle = document.querySelector(cssSelector);
        this.#host = hostEle;
        this.#title = "FO76 Perk String Convertor";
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
        <div style="display:grid;grid-template-columns:1fr">
            <div>
                Perk String: <input id="input" style="width: 100%;"/>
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
            this.generate();
        });
        btnGenerateEle.textContent = "Generate";
        btnDivEle.appendChild(btnGenerateEle);
        generateDivEle.prepend(btnDivEle)
        contentEle.appendChild(generateDivEle);
        containerEle.appendChild(contentEle);
        this.#pageEle.appendChild(containerEle);
    }

    generate() {
        const input = document.getElementById('input').value;
    
        let result = '';
        for (let i = 0; i < input.length; i = i + 3) {
            result += input[i] + input[i + 1] + (parseInt(input[i + 2]) - 1);
        }
        document.getElementById('output').innerHTML = result;
    }

    attach() {
        document.querySelector('title').textContent = this.#title;
        this.#host.appendChild(this.#pageEle);
        history.pushState({}, null, "#perkStringConvertor")
    }

    detach() {
        this.#host.innerHTML = '';
    }
}

classPage.perkStringConvertor = PerkStringConvertor;