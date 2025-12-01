const h1 = document.querySelector("h1");
let originalText = h1.innerText;
let randomchars = "ABCDEFGHIJKLMNOPQRSTUVabcdefghijklmnopqrstuv";

h1.addEventListener("mouseenter", () => {
    let iteration = 0;

    let stv = setInterval(() => {

        let newText = originalText
            .split("")
            .map((val, index) => {
                if (index < iteration) {
                    return val;
                }
                return randomchars[Math.floor(Math.random() * randomchars.length)];
            })
            .join("");

        h1.innerHTML = newText;

        iteration += .25;

        if (iteration > originalText.length) {
            clearInterval(stv);
        }

    }, 30);
});
