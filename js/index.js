const loadScript = (path, callback = () => {}) => {
    const existingScript = document.querySelector(`script[src="${path}"]`);

    if (!existingScript) {
        const script = document.createElement('script');
        script.type = 'text/javascript';
        script.src = path;
        script.onload = callback; // Call the callback when the script loads
        document.head.appendChild(script);
    } else {
        console.log('script already loaded.');
        callback();
    }
}

let host = null;
let currentPage = null;
let classPage = {};
let hashLocation = {
    '': "js/main.js",
    main: "js/main.js",
    passwordGenerator: "js/util/passwordGenerator.js",
    perkStringConvertor: "js/util/perkStringConvertor.js",
    gravityBall: 'js/fun/gravityBall.js',
}

document.addEventListener('DOMContentLoaded', () => {
    window.onpopstate = () => {
        goToPage(location.hash);
    }
    loadScript(hashLocation.main, () => {
        goToPage(location.hash);
    });
})

const createLinkElement = (pagename, textContent) => {
    return `<span onclick="goToPage('${pagename}')">${textContent}</span>`
}

const attachPage = (pageName) => {
    if (currentPage) {
        currentPage.detach();
    }
    currentPage = new classPage[pageName]('#content');
    currentPage.attach();
}

const goToPage = (pageName) => {
    if (!pageName) {
        pageName = 'main';
        attachPage(pageName);
    } else {
        pageName = pageName.replace('#', '');
        loadScript(hashLocation[pageName], () => {
            attachPage(pageName);
        })
    }
}