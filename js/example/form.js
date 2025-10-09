class FormExamplePage {
    #host = null;
    #title = null;
    #pageEle = null;
    constructor(cssSelector) {
        const hostEle = document.querySelector(cssSelector);
        this.#host = hostEle;
        this.#title = "Form Example";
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
        <input type="text" maxlength="10" value="test" />
        <select>
            <optgroup label="Theropods">
                <option>Tyrannosaurus</option>
                <option>Velociraptor</option>
                <option>Deinonychus</option>
            </optgroup>
            <optgroup label="Sauropods">
                <option>Diplodocus</option>
                <option>Saltasaurus</option>
                <option>Apatosaurus</option>
            </optgroup>
        </select>
        `;
        containerEle.appendChild(contentEle);
        this.#pageEle.appendChild(containerEle);
    }

    attach() {
        document.querySelector('title').textContent = this.#title;
        this.#host.appendChild(this.#pageEle);
        history.pushState({}, null, "#formExample")
    }

    detach() {
        this.#host.innerHTML = '';
    }
}

classPage.formExample = FormExamplePage;