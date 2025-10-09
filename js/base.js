class BasePage {
    #host = null;
    #title = null;
    #pageEle = null;
    constructor(cssSelector) {
        const hostEle = document.querySelector(cssSelector);
        this.#host = hostEle;
        this.#title = "Base";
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
        `;
        containerEle.appendChild(contentEle);
        this.#pageEle.appendChild(containerEle);
    }

    attach() {
        document.querySelector('title').textContent = this.#title;
        this.#host.appendChild(this.#pageEle);
        history.pushState({}, null, "#form")
    }

    detach() {
        this.#host.innerHTML = '';
    }
}